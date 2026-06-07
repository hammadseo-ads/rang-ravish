"use server";

import { eq, inArray } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";
import { products, productVariants, orders, orderItems } from "@/lib/schema";
import {
  getSettings,
  shippingFeeNumber,
  freeShippingThreshold,
} from "@/lib/settings";

export type CheckoutItem = {
  productId: number;
  variant: string | null;
  quantity: number;
};

export type CheckoutState = {
  ok: boolean;
  error?: string;
  orderNumber?: string;
};

export async function createOrder(
  _prev: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const customerName = String(formData.get("customerName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  const itemsRaw = String(formData.get("items") ?? "[]");

  // ── Validate customer details ──
  if (!customerName || !phone || !address || !city) {
    return { ok: false, error: "Please fill in your name, phone, address and city." };
  }
  if (!/^[0-9+\-\s]{7,}$/.test(phone)) {
    return { ok: false, error: "Please enter a valid phone number." };
  }

  let parsed: CheckoutItem[];
  try {
    parsed = JSON.parse(itemsRaw);
  } catch {
    return { ok: false, error: "Your cart could not be read. Please try again." };
  }
  if (!Array.isArray(parsed) || parsed.length === 0) {
    return { ok: false, error: "Your cart is empty." };
  }

  // ── Re-price everything server-side (never trust client prices) ──
  const productIds = [...new Set(parsed.map((i) => i.productId))];
  const dbProducts = await db
    .select()
    .from(products)
    .where(inArray(products.id, productIds));
  const dbVariants = await db
    .select()
    .from(productVariants)
    .where(inArray(productVariants.productId, productIds));

  const productMap = new Map(dbProducts.map((p) => [p.id, p]));

  const lineItems: {
    productId: number;
    titleSnapshot: string;
    variantSnapshot: string | null;
    imageSnapshot: string | null;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }[] = [];

  for (const item of parsed) {
    const product = productMap.get(item.productId);
    if (!product || !product.isActive) continue;
    if (product.stockStatus === "out_of_stock") continue;

    const qty = Math.max(1, Math.min(99, Math.floor(item.quantity) || 1));

    // Derive variant price override server-side by matching variant values
    // present in the chosen variant label (e.g. "Color: Pink Blossom").
    const overrides = dbVariants
      .filter(
        (v) =>
          v.productId === product.id &&
          v.priceOverride != null &&
          item.variant?.includes(v.value),
      )
      .map((v) => v.priceOverride as number);
    const unitPrice =
      overrides.length > 0 ? Math.max(...overrides) : product.price;

    lineItems.push({
      productId: product.id,
      titleSnapshot: product.title,
      variantSnapshot: item.variant ?? null,
      imageSnapshot: product.images?.[0] ?? null,
      unitPrice,
      quantity: qty,
      lineTotal: unitPrice * qty,
    });
  }

  if (lineItems.length === 0) {
    return {
      ok: false,
      error: "None of the items in your cart are available anymore.",
    };
  }

  const subtotal = lineItems.reduce((s, i) => s + i.lineTotal, 0);

  const settings = await getSettings();
  const baseShip = shippingFeeNumber(settings);
  const threshold = freeShippingThreshold(settings);
  const shippingFee = threshold > 0 && subtotal >= threshold ? 0 : baseShip;
  const total = subtotal + shippingFee;

  // ── Persist ──
  // Insert with a unique temporary number, then derive the human-friendly
  // order number from the row's serial id. This is collision-proof even under
  // concurrent checkouts (a count()-based number could race and clash).
  const [created] = await db
    .insert(orders)
    .values({
      // Unique temporary value that fits order_number's varchar(30).
      orderNumber: `TMP-${randomUUID().replace(/-/g, "").slice(0, 24)}`,
      customerName,
      phone,
      email: email || null,
      address,
      city,
      notes: notes || null,
      status: "pending",
      subtotal,
      shippingFee,
      total,
    })
    .returning({ id: orders.id });

  const orderNumber = `RR-${1000 + created.id}`;
  await db
    .update(orders)
    .set({ orderNumber })
    .where(eq(orders.id, created.id));

  const order = { id: created.id, orderNumber };

  await db.insert(orderItems).values(
    lineItems.map((li) => ({
      orderId: order.id,
      productId: li.productId,
      titleSnapshot: li.titleSnapshot,
      variantSnapshot: li.variantSnapshot,
      imageSnapshot: li.imageSnapshot,
      unitPrice: li.unitPrice,
      quantity: li.quantity,
      lineTotal: li.lineTotal,
    })),
  );

  return { ok: true, orderNumber: order.orderNumber };
}
