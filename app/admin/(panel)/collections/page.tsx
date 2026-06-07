import Link from "next/link";
import Image from "next/image";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { collections } from "@/lib/schema";
import { deleteCollection } from "@/app/admin/actions";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Collections" };

export default async function AdminCollectionsPage() {
  const list = await db
    .select()
    .from(collections)
    .orderBy(asc(collections.sortOrder));

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-ink">Collections</h1>
        <Link
          href="/admin/collections/new"
          className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
        >
          + New collection
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-rose-100 bg-cream">
        {list.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-ink-soft">
            No collections yet.
          </p>
        ) : (
          <ul className="divide-y divide-rose-50">
            {list.map((c) => (
              <li key={c.id} className="flex items-center gap-4 px-4 py-3 sm:px-5">
                <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-rose-50">
                  {c.imageUrl ? (
                    <Image src={c.imageUrl} alt={c.name} fill sizes="56px" className="object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-lg">
                      🗂️
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">{c.name}</p>
                  <p className="text-sm text-ink-soft">
                    /{c.slug}
                    {!c.isActive && " · Hidden"}
                    {c.isFeatured && " · ★ Featured"}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Link
                    href={`/admin/collections/${c.id}`}
                    className="rounded-lg px-3 py-1.5 text-sm text-rose-700 hover:bg-rose-50"
                  >
                    Edit
                  </Link>
                  <DeleteButton action={deleteCollection} id={c.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
