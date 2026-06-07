import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { orders } from "@/lib/schema";
import { formatPKR, formatDate } from "@/lib/format";
import StatusBadge from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";
export const metadata = { title: "Orders" };

const FILTERS = [
  { key: "", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "confirmed", label: "Confirmed" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  const list = await (status
    ? db.select().from(orders).where(eq(orders.status, status)).orderBy(desc(orders.createdAt))
    : db.select().from(orders).orderBy(desc(orders.createdAt)));

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">Orders</h1>

      <div className="mt-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = (status ?? "") === f.key;
          return (
            <Link
              key={f.key}
              href={f.key ? `/admin/orders?status=${f.key}` : "/admin/orders"}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-rose-600 text-white"
                  : "border border-rose-200 text-ink-soft hover:bg-rose-50"
              }`}
            >
              {f.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-rose-100 bg-cream">
        {list.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-ink-soft">
            No orders found.
          </p>
        ) : (
          <ul className="divide-y divide-rose-50">
            {list.map((o) => (
              <li key={o.id}>
                <Link
                  href={`/admin/orders/${o.id}`}
                  className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-rose-50/50"
                >
                  <div>
                    <p className="font-medium text-ink">{o.orderNumber}</p>
                    <p className="text-sm text-ink-soft">
                      {o.customerName} · {o.phone}
                    </p>
                    <p className="text-xs text-ink-soft">
                      {formatDate(o.createdAt)} · {o.city}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="font-semibold text-ink">
                      {formatPKR(o.total)}
                    </span>
                    <StatusBadge status={o.status} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
