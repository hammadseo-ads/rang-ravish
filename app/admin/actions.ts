"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  products,
  productVariants,
  collections,
  orders,
  banners,
  navItems,
  footerLinks,
  settings,
} from "@/lib/schema";
import { authenticate, startSession, endSession } from "@/lib/auth";
import { slugify } from "@/lib/format";
import { deleteImage } from "@/lib/blob";

// ── helpers ──────────────────────────────────────────────────
function str(fd: FormData, key: string): string {
  return String(fd.get(key) ?? "").trim();
}
function intOrNull(fd: FormData, key: string): number | null {
  const v = str(fd, key);
  if (v === "") return null;
  const n = Number.parseInt(v, 10);
  return Number.isNaN(n) ? null : n;
}
function int(fd: FormData, key: string, fallback = 0): number {
  return intOrNull(fd, key) ?? fallback;
}
function bool(fd: FormData, key: string): boolean {
  const v = fd.get(key);
  return v === "on" || v === "true" || v === "1";
}
function jsonArray<T>(fd: FormData, key: string): T[] {
  try {
    const parsed = JSON.parse(str(fd, key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export type ActionState = { error?: string };

// ── Auth ─────────────────────────────────────────────────────
export async function loginAction(
  _prev: ActionState,
  fd: FormData,
): Promise<ActionState> {
  const email = str(fd, "email");
  const password = str(fd, "password");
  const from = str(fd, "from") || "/admin";

  if (!email || !password) return { error: "Email and password are required." };

  const user = await authenticate(email, password);
  if (!user) return { error: "Invalid email or password." };

  await startSession({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });
  redirect(from.startsWith("/admin") ? from : "/admin");
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login");
}

// ── Products ─────────────────────────────────────────────────
async function saveVariants(
  productId: number,
  variants: { name: string; value: string; priceOverride: number | null }[],
) {
  await db.delete(productVariants).where(eq(productVariants.productId, productId));
  const clean = variants.filter((v) => v.name?.trim() && v.value?.trim());
  if (clean.length > 0) {
    await db.insert(productVariants).values(
      clean.map((v, i) => ({
        productId,
        name: v.name.trim(),
        value: v.value.trim(),
        priceOverride:
          typeof v.priceOverride === "number" && !Number.isNaN(v.priceOverride)
            ? v.priceOverride
            : null,
        sortOrder: i,
      })),
    );
  }
}

export async function createProduct(
  _prev: ActionState,
  fd: FormData,
): Promise<ActionState> {
  const title = str(fd, "title");
  if (!title) return { error: "Title is required." };

  const slug = slugify(str(fd, "slug") || title);
  if (!slug) return { error: "Could not generate a slug from the title." };

  const images = jsonArray<string>(fd, "images");
  const variants = jsonArray<{
    name: string;
    value: string;
    priceOverride: number | null;
  }>(fd, "variants");

  try {
    const [product] = await db
      .insert(products)
      .values({
        title,
        slug,
        description: str(fd, "description") || null,
        price: int(fd, "price"),
        compareAtPrice: intOrNull(fd, "compareAtPrice"),
        collectionId: intOrNull(fd, "collectionId"),
        images,
        stockStatus: str(fd, "stockStatus") || "in_stock",
        isActive: bool(fd, "isActive"),
        isFeatured: bool(fd, "isFeatured"),
      })
      .returning({ id: products.id });

    await saveVariants(product.id, variants);
  } catch (e) {
    return { error: errMsg(e, "slug already exists") };
  }

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProduct(
  _prev: ActionState,
  fd: FormData,
): Promise<ActionState> {
  const id = intOrNull(fd, "id");
  if (!id) return { error: "Missing product id." };

  const title = str(fd, "title");
  if (!title) return { error: "Title is required." };
  const slug = slugify(str(fd, "slug") || title);

  const images = jsonArray<string>(fd, "images");
  const variants = jsonArray<{
    name: string;
    value: string;
    priceOverride: number | null;
  }>(fd, "variants");

  try {
    await db
      .update(products)
      .set({
        title,
        slug,
        description: str(fd, "description") || null,
        price: int(fd, "price"),
        compareAtPrice: intOrNull(fd, "compareAtPrice"),
        collectionId: intOrNull(fd, "collectionId"),
        images,
        stockStatus: str(fd, "stockStatus") || "in_stock",
        isActive: bool(fd, "isActive"),
        isFeatured: bool(fd, "isFeatured"),
      })
      .where(eq(products.id, id));

    await saveVariants(id, variants);
  } catch (e) {
    return { error: errMsg(e, "slug already exists") };
  }

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProduct(fd: FormData) {
  const id = intOrNull(fd, "id");
  if (!id) return;
  const [p] = await db.select().from(products).where(eq(products.id, id)).limit(1);
  await db.delete(products).where(eq(products.id, id));
  if (p?.images) for (const url of p.images) await deleteImage(url);
  revalidatePath("/admin/products");
}

// ── Collections ──────────────────────────────────────────────
export async function createCollection(
  _prev: ActionState,
  fd: FormData,
): Promise<ActionState> {
  const name = str(fd, "name");
  if (!name) return { error: "Name is required." };
  const slug = slugify(str(fd, "slug") || name);

  try {
    await db.insert(collections).values({
      name,
      slug,
      description: str(fd, "description") || null,
      imageUrl: str(fd, "imageUrl") || null,
      sortOrder: int(fd, "sortOrder"),
      isActive: bool(fd, "isActive"),
      isFeatured: bool(fd, "isFeatured"),
    });
  } catch (e) {
    return { error: errMsg(e, "slug already exists") };
  }
  revalidatePath("/admin/collections");
  redirect("/admin/collections");
}

export async function updateCollection(
  _prev: ActionState,
  fd: FormData,
): Promise<ActionState> {
  const id = intOrNull(fd, "id");
  if (!id) return { error: "Missing id." };
  const name = str(fd, "name");
  if (!name) return { error: "Name is required." };
  const slug = slugify(str(fd, "slug") || name);

  try {
    await db
      .update(collections)
      .set({
        name,
        slug,
        description: str(fd, "description") || null,
        imageUrl: str(fd, "imageUrl") || null,
        sortOrder: int(fd, "sortOrder"),
        isActive: bool(fd, "isActive"),
        isFeatured: bool(fd, "isFeatured"),
      })
      .where(eq(collections.id, id));
  } catch (e) {
    return { error: errMsg(e, "slug already exists") };
  }
  revalidatePath("/admin/collections");
  redirect("/admin/collections");
}

export async function deleteCollection(fd: FormData) {
  const id = intOrNull(fd, "id");
  if (!id) return;
  await db.delete(collections).where(eq(collections.id, id));
  revalidatePath("/admin/collections");
}

// ── Orders ───────────────────────────────────────────────────
export async function updateOrderStatus(fd: FormData) {
  const id = intOrNull(fd, "id");
  const status = str(fd, "status");
  const allowed = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
  if (!id || !allowed.includes(status)) return;
  await db.update(orders).set({ status }).where(eq(orders.id, id));
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
}

// ── Banners ──────────────────────────────────────────────────
export async function saveBanner(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const id = intOrNull(fd, "id");
  const values = {
    imageUrl: str(fd, "imageUrl") || null,
    title: str(fd, "title") || null,
    subtitle: str(fd, "subtitle") || null,
    ctaLabel: str(fd, "ctaLabel") || null,
    ctaHref: str(fd, "ctaHref") || null,
    align: str(fd, "align") || "left",
    sortOrder: int(fd, "sortOrder"),
    isActive: bool(fd, "isActive"),
  };
  if (id) {
    await db.update(banners).set(values).where(eq(banners.id, id));
  } else {
    await db.insert(banners).values(values);
  }
  revalidatePath("/admin/banners");
  redirect("/admin/banners");
}

export async function deleteBanner(fd: FormData) {
  const id = intOrNull(fd, "id");
  if (!id) return;
  await db.delete(banners).where(eq(banners.id, id));
  revalidatePath("/admin/banners");
}

// ── Navigation ───────────────────────────────────────────────
export async function createNavItem(fd: FormData) {
  const label = str(fd, "label");
  const href = str(fd, "href");
  if (!label || !href) return;
  await db.insert(navItems).values({
    label,
    href,
    sortOrder: int(fd, "sortOrder"),
    isActive: true,
  });
  revalidatePath("/admin/navigation");
}

export async function deleteNavItem(fd: FormData) {
  const id = intOrNull(fd, "id");
  if (!id) return;
  await db.delete(navItems).where(eq(navItems.id, id));
  revalidatePath("/admin/navigation");
}

// ── Footer ───────────────────────────────────────────────────
export async function createFooterLink(fd: FormData) {
  const groupLabel = str(fd, "groupLabel");
  const label = str(fd, "label");
  const href = str(fd, "href");
  if (!groupLabel || !label || !href) return;
  await db.insert(footerLinks).values({
    groupLabel,
    label,
    href,
    sortOrder: int(fd, "sortOrder"),
  });
  revalidatePath("/admin/footer");
}

export async function deleteFooterLink(fd: FormData) {
  const id = intOrNull(fd, "id");
  if (!id) return;
  await db.delete(footerLinks).where(eq(footerLinks.id, id));
  revalidatePath("/admin/footer");
}

// ── Settings ─────────────────────────────────────────────────
export async function updateSettings(fd: FormData) {
  const keys = [
    "brand_name",
    "whatsapp_number",
    "contact_phone",
    "contact_email",
    "instagram_url",
    "facebook_url",
    "tiktok_url",
    "shipping_fee",
    "free_shipping_threshold",
    "announcement_bar",
    "footer_about",
  ];
  for (const key of keys) {
    const value = str(fd, key);
    await db
      .insert(settings)
      .values({ key, value })
      .onConflictDoUpdate({ target: settings.key, set: { value } });
  }
  revalidatePath("/admin/settings");
  revalidatePath("/", "layout");
}

// ── util ─────────────────────────────────────────────────────
function errMsg(e: unknown, hint: string): string {
  const m = e instanceof Error ? e.message : "";
  if (m.includes("duplicate") || m.includes("unique")) {
    return `That ${hint}. Please choose a different one.`;
  }
  return "Something went wrong. Please try again.";
}
