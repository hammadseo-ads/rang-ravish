import Link from "next/link";
import Image from "next/image";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { banners } from "@/lib/schema";
import { deleteBanner } from "@/app/admin/actions";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Banners" };

export default async function AdminBannersPage() {
  const list = await db.select().from(banners).orderBy(asc(banners.sortOrder));

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-ink">Homepage banners</h1>
        <Link
          href="/admin/banners/new"
          className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
        >
          + New banner
        </Link>
      </div>
      <p className="mt-1 text-sm text-ink-soft">
        The first active banner becomes the hero; the next two appear as promo
        tiles below the collections.
      </p>

      <div className="mt-6 space-y-3">
        {list.length === 0 ? (
          <p className="rounded-2xl border border-rose-100 bg-cream px-5 py-12 text-center text-sm text-ink-soft">
            No banners yet.
          </p>
        ) : (
          list.map((b) => (
            <div
              key={b.id}
              className="flex items-center gap-4 rounded-2xl border border-rose-100 bg-cream p-3"
            >
              <div className="relative h-16 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-rose-50">
                {b.imageUrl ? (
                  <Image src={b.imageUrl} alt={b.title ?? ""} fill sizes="112px" className="object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-lg">
                    🖼️
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ink">
                  {b.title || "(untitled banner)"}
                </p>
                <p className="text-sm text-ink-soft">
                  Order {b.sortOrder}
                  {!b.isActive && " · Hidden"}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Link
                  href={`/admin/banners/${b.id}`}
                  className="rounded-lg px-3 py-1.5 text-sm text-rose-700 hover:bg-rose-50"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteBanner} id={b.id} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
