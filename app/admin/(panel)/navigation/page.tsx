import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { navItems } from "@/lib/schema";
import { createNavItem, deleteNavItem } from "@/app/admin/actions";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Navigation" };

export default async function AdminNavigationPage() {
  const list = await db.select().from(navItems).orderBy(asc(navItems.sortOrder));

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">Navigation menu</h1>
      <p className="mt-1 text-sm text-ink-soft">
        Links shown in the top navigation bar of your store.
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-rose-100 bg-cream">
        {list.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-ink-soft">
            No menu links yet.
          </p>
        ) : (
          <ul className="divide-y divide-rose-50">
            {list.map((n) => (
              <li
                key={n.id}
                className="flex items-center justify-between gap-3 px-5 py-3"
              >
                <div>
                  <p className="font-medium text-ink">{n.label}</p>
                  <p className="text-sm text-ink-soft">{n.href}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-ink-soft">#{n.sortOrder}</span>
                  <DeleteButton action={deleteNavItem} id={n.id} label="Remove" />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Add new */}
      <form
        action={createNavItem}
        className="mt-6 rounded-2xl border border-rose-100 bg-cream p-5"
      >
        <h2 className="mb-4 font-semibold text-ink">Add a link</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="label"
            placeholder="Label (e.g. Bracelets)"
            required
            className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
          <input
            name="href"
            placeholder="Link (e.g. /collections/bracelets)"
            required
            className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
          <input
            name="sortOrder"
            type="number"
            placeholder="Order"
            defaultValue="0"
            className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
        </div>
        <button
          type="submit"
          className="mt-4 rounded-full bg-rose-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
        >
          Add link
        </button>
      </form>
    </div>
  );
}
