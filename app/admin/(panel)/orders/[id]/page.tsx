import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { orders, orderItems } from "@/lib/schema";
import { formatPKR, formatDate } from "@/lib/format";
import StatusBadge from "@/components/admin/StatusBadge";
import { updateOrderStatus } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

const NEXT_ACTIONS: { status: string; label: string }[] = [
  { status: "confirmed", label: "Confirm order" },
  { status: "shipped", label: "Mark as shipped" },
  { status: "delivered", label: "Mark as delivered" },
  { status: "cancelled", label: "Cancel order" },
];

export default async function AdminOrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const orderId = Number.parseInt(id, 10);
  if (Number.isNaN(orderId)) notFound();

  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.id, orderId))
    .limit(1);
  if (!order) notFound();

  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id))
    .orderBy(asc(orderItems.id));

  return (
    <div>
      <Link href="/admin/orders" className="text-sm text-rose-700 hover:underline">
        ← Back to orders
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{order.orderNumber}</h1>
          <p className="text-sm text-ink-soft">{formatDate(order.createdAt)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Status actions */}
      <div className="mt-6 rounded-2xl border border-rose-100 bg-cream p-5">
        <h2 className="text-sm font-semibold text-ink">Update status</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {NEXT_ACTIONS.map((a) => (
            <form action={updateOrderStatus} key={a.status}>
              <input type="hidden" name="id" value={order.id} />
              <input type="hidden" name="status" value={a.status} />
              <button
                type="submit"
                disabled={order.status === a.status}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40 ${
                  a.status === "cancelled"
                    ? "border border-rose-300 text-rose-700 hover:bg-rose-50"
                    : "bg-rose-600 text-white hover:bg-rose-700"
                }`}
              >
                {a.label}
              </button>
            </form>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2 rounded-2xl border border-rose-100 bg-cream p-5">
          <h2 className="font-semibold text-ink">Items</h2>
          <ul className="mt-4 divide-y divide-rose-50">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-medium text-ink">{i.titleSnapshot}</p>
                  {i.variantSnapshot && (
                    <p className="text-ink-soft">{i.variantSnapshot}</p>
                  )}
                  <p className="text-ink-soft">
                    {formatPKR(i.unitPrice)} × {i.quantity}
                  </p>
                </div>
                <span className="font-semibold text-ink">
                  {formatPKR(i.lineTotal)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1.5 border-t border-rose-100 pt-4 text-sm">
            <Row label="Subtotal" value={formatPKR(order.subtotal)} />
            <Row
              label="Shipping"
              value={order.shippingFee === 0 ? "Free" : formatPKR(order.shippingFee)}
            />
            <div className="flex justify-between pt-1 text-base font-semibold text-ink">
              <span>Total (COD)</span>
              <span>{formatPKR(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Customer */}
        <div className="rounded-2xl border border-rose-100 bg-cream p-5 text-sm">
          <h2 className="font-semibold text-ink">Customer</h2>
          <dl className="mt-3 space-y-2">
            <Info label="Name" value={order.customerName} />
            <Info label="Phone" value={order.phone} />
            {order.email && <Info label="Email" value={order.email} />}
            <Info label="City" value={order.city} />
            <Info label="Address" value={order.address} />
            {order.notes && <Info label="Notes" value={order.notes} />}
          </dl>
          <a
            href={`https://wa.me/${order.phone.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-full bg-[#25D366] px-4 py-2 text-center text-sm font-medium text-white hover:opacity-90"
          >
            💬 Message on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-ink-soft">
      <span>{label}</span>
      <span className="text-ink">{value}</span>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-ink-soft/70">
        {label}
      </dt>
      <dd className="text-ink">{value}</dd>
    </div>
  );
}
