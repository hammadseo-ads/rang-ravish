import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { orders, orderItems } from "@/lib/schema";
import { formatPKR } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order confirmed" };

export default async function OrderPage({
  params,
}: {
  params: Promise<{ number: string }>;
}) {
  const { number } = await params;

  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, number))
    .limit(1);

  if (!order) notFound();

  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id))
    .orderBy(asc(orderItems.id));

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <span className="text-5xl">🌸</span>
        <h1 className="mt-4 text-3xl font-semibold text-ink">
          Thank you, {order.customerName.split(" ")[0]}!
        </h1>
        <p className="mt-2 text-ink-soft">
          Your order <span className="font-semibold text-ink">{order.orderNumber}</span>{" "}
          has been placed. We&apos;ll call you on{" "}
          <span className="font-medium">{order.phone}</span> to confirm.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-rose-100 bg-blush p-6">
        <h2 className="text-lg font-semibold text-ink">Order summary</h2>
        <ul className="mt-4 space-y-3">
          {items.map((i) => (
            <li key={i.id} className="flex justify-between gap-3 text-sm">
              <span className="text-ink-soft">
                {i.titleSnapshot}
                {i.variantSnapshot ? ` — ${i.variantSnapshot}` : ""}{" "}
                <span className="text-ink-soft/70">× {i.quantity}</span>
              </span>
              <span className="font-medium text-ink">
                {formatPKR(i.lineTotal)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 space-y-2 border-t border-rose-100 pt-4 text-sm">
          <div className="flex justify-between text-ink-soft">
            <span>Subtotal</span>
            <span className="text-ink">{formatPKR(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-ink-soft">
            <span>Shipping</span>
            <span className="text-ink">
              {order.shippingFee === 0 ? "Free" : formatPKR(order.shippingFee)}
            </span>
          </div>
          <div className="flex justify-between border-t border-rose-100 pt-3 text-base font-semibold text-ink">
            <span>Total (Cash on Delivery)</span>
            <span>{formatPKR(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-rose-100 p-6 text-sm text-ink-soft">
        <h3 className="font-semibold text-ink">Delivery to</h3>
        <p className="mt-2">{order.customerName}</p>
        <p>{order.address}</p>
        <p>{order.city}</p>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/collections"
          className="inline-block rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-700"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
