import Link from "next/link";
import Image from "next/image";
import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import { formatPKR } from "@/lib/format";
import { deleteProduct } from "@/app/admin/actions";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Products" };

export default async function AdminProductsPage() {
  const list = await db.select().from(products).orderBy(desc(products.createdAt));

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-ink">Products</h1>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
        >
          + New product
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-rose-100 bg-cream">
        {list.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-ink-soft">
            No products yet. Click “New product” to add your first piece.
          </p>
        ) : (
          <ul className="divide-y divide-rose-50">
            {list.map((p) => (
              <li
                key={p.id}
                className="flex items-center gap-4 px-4 py-3 sm:px-5"
              >
                <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-rose-50">
                  {p.images?.[0] ? (
                    <Image
                      src={p.images[0]}
                      alt={p.title}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-lg">
                      🌸
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">{p.title}</p>
                  <p className="text-sm text-ink-soft">
                    {formatPKR(p.price)}
                    {!p.isActive && " · Hidden"}
                    {p.isFeatured && " · ★ Featured"}
                    {p.stockStatus === "out_of_stock" && " · Sold out"}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="rounded-lg px-3 py-1.5 text-sm text-rose-700 hover:bg-rose-50"
                  >
                    Edit
                  </Link>
                  <DeleteButton action={deleteProduct} id={p.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
