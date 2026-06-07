import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { footerLinks } from "@/lib/schema";
import { createFooterLink, deleteFooterLink } from "@/app/admin/actions";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Footer" };

export default async function AdminFooterPage() {
  const list = await db
    .select()
    .from(footerLinks)
    .orderBy(asc(footerLinks.groupLabel), asc(footerLinks.sortOrder));

  // group for display
  const groups: { label: string; links: typeof list }[] = [];
  for (const l of list) {
    let g = groups.find((x) => x.label === l.groupLabel);
    if (!g) {
      g = { label: l.groupLabel, links: [] };
      groups.push(g);
    }
    g.links.push(l);
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">Footer links</h1>
      <p className="mt-1 text-sm text-ink-soft">
        Links are grouped by their column heading (e.g. “Shop”, “Help”).
      </p>

      <div className="mt-6 space-y-4">
        {groups.length === 0 ? (
          <p className="rounded-2xl border border-rose-100 bg-cream px-5 py-8 text-center text-sm text-ink-soft">
            No footer links yet.
          </p>
        ) : (
          groups.map((g) => (
            <div key={g.label} className="rounded-2xl border border-rose-100 bg-cream p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
                {g.label}
              </h2>
              <ul className="mt-3 divide-y divide-rose-50">
                {g.links.map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-3 py-2">
                    <div>
                      <p className="text-sm font-medium text-ink">{l.label}</p>
                      <p className="text-xs text-ink-soft">{l.href}</p>
                    </div>
                    <DeleteButton action={deleteFooterLink} id={l.id} label="Remove" />
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      {/* Add new */}
      <form
        action={createFooterLink}
        className="mt-6 rounded-2xl border border-rose-100 bg-cream p-5"
      >
        <h2 className="mb-4 font-semibold text-ink">Add a footer link</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            name="groupLabel"
            placeholder="Column (e.g. Shop)"
            required
            className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
          <input
            name="label"
            placeholder="Label (e.g. All jewelry)"
            required
            className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
          <input
            name="href"
            placeholder="Link (e.g. /collections)"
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
