import { notFound } from "next/navigation";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { collections, products } from "@/lib/schema";
import ProductCard from "@/components/store/ProductCard";
import ImageFrame from "@/components/store/ImageFrame";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [c] = await db
    .select()
    .from(collections)
    .where(eq(collections.slug, slug))
    .limit(1);
  return { title: c?.name ?? "Collection" };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [collection] = await db
    .select()
    .from(collections)
    .where(eq(collections.slug, slug))
    .limit(1);

  if (!collection || !collection.isActive) notFound();

  const items = await db
    .select()
    .from(products)
    .where(
      and(
        eq(products.collectionId, collection.id),
        eq(products.isActive, true),
      ),
    )
    .orderBy(desc(products.createdAt));

  return (
    <div>
      {/* Collection header */}
      <div className="relative">
        <ImageFrame
          src={collection.imageUrl}
          alt={collection.name}
          label={`${collection.name} cover`}
          ratio="aspect-[16/6]"
          rounded="rounded-none"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center bg-ink/25">
          <div className="text-center text-white">
            <p className="font-script text-2xl">Collection</p>
            <h1 className="text-4xl font-semibold sm:text-5xl">
              {collection.name}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {collection.description && (
          <p className="mx-auto mb-10 max-w-2xl text-center text-ink-soft">
            {collection.description}
          </p>
        )}

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {items.length > 0 ? (
            items.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <p className="col-span-full text-center text-ink-soft">
              No products in this collection yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
