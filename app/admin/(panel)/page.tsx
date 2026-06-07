import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { orders, products, collections } from "@/lib/schema";
import { formatPKR, formatDate } from "@/lib/format";
import StatusBadge from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const [
    [{ totalOrders }],
    [{ pendingOrders }],
    [{ totalProducts }],
    [{ totalCollections }],
    recent,
  ] = await Promise.all([
    db.select({ totalOrders: count() }).from(orders),
    db
      .select({ pendingOrders: count() })
      .from(orders)
      .where(eq(orders.status, "pending")),
    db.select({ totalProducts: count() }).from(products),
    db.select({ totalCollections: count() }).from(collections),
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(8),
  ]);

  const stats = [
    { label: "Total orders", value: totalOrders, href: "/admin/orders" },
    {
      label: "Pending orders",
      value: pendingOrders,
      href: "/admin/orders?status=pending",
      highlight: pendingOrders > 0,
    },
    { label: "Products", value: totalProducts, href: "/admin/products" },
    { label: "Collections", value: totalCollections, href: "/admin/collections" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">Dashboard</h1>
      <p className="mt-1 text-sm text-ink-soft">
        Welcome back — here&apos;s what&apos;s happening in your store.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`rounded-2xl border p-5 transition-colors hover:border-rose-300 ${
              s.highlight
                ? "border-rose-300 bg-rose-50"
                : "border-rose-100 bg-cream"
            }`}
          >
            <p className="text-3xl font-semibold text-ink">{s.value}</p>
            <p className="mt-1 text-sm text-ink-soft">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-rose-100 bg-cream">
        <div className="flex items-center justify-between border-b border-rose-100 px-5 py-4">
          <h2 className="font-semibold text-ink">Recent orders</h2>
          <Link href="/admin/orders" className="text-sm text-rose-700 hover:underline">
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-ink-soft">
            No orders yet.
          </p>
        ) : (
          <ul className="divide-y divide-rose-50">
            {recent.map((o) => (
              <li key={o.id}>
                <Link
                  href={`/admin/orders/${o.id}`}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-rose-50/50"
                >
                  <div>
                    <p className="font-medium text-ink">
                      {o.orderNumber} · {o.customerName}
                    </p>
                    <p className="text-xs text-ink-soft">
                      {formatDate(o.createdAt)} · {o.city}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-ink">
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
