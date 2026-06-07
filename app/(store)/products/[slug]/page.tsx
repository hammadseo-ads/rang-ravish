import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, desc, eq, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { products, productVariants, collections } from "@/lib/schema";
import ProductGallery from "@/components/store/ProductGallery";
import ProductPurchase from "@/components/store/ProductPurchase";
import ProductCard from "@/components/store/ProductCard";
import SectionHeading from "@/components/store/SectionHeading";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [p] = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);
  return {
    title: p?.title ?? "Product",
    description: p?.description?.slice(0, 150),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  if (!product || !product.isActive) notFound();

  const [variants, collection] = await Promise.all([
    db
      .select()
      .from(productVariants)
      .where(eq(productVariants.productId, product.id))
      .orderBy(asc(productVariants.sortOrder)),
    product.collectionId
      ? db
          .select()
          .from(collections)
          .where(eq(collections.id, product.collectionId))
          .limit(1)
          .then((r) => r[0])
      : Promise.resolve(undefined),
  ]);

  const related = await db
    .select()
    .from(products)
    .where(
      and(
        eq(products.isActive, true),
        ne(products.id, product.id),
        product.collectionId
          ? eq(products.collectionId, product.collectionId)
          : undefined,
      ),
    )
    .orderBy(desc(products.createdAt))
    .limit(4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-28 sm:px-6 sm:pb-10 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-ink-soft">
        <Link href="/" className="hover:text-rose-700">
          Home
        </Link>
        <span className="mx-2">/</span>
        {collection && (
          <>
            <Link
              href={`/collections/${collection.slug}`}
              className="hover:text-rose-700"
            >
              {collection.name}
            </Link>
            <span className="mx-2">/</span>
          </>
        )}
        <span className="text-ink">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images ?? []} title={product.title} />

        <div>
          <h1 className="text-3xl font-semibold text-ink sm:text-4xl">
            {product.title}
          </h1>

          <ProductPurchase
            product={{
              id: product.id,
              slug: product.slug,
              title: product.title,
              price: product.price,
              compareAtPrice: product.compareAtPrice,
              images: product.images ?? [],
              stockStatus: product.stockStatus,
            }}
            variants={variants.map((v) => ({
              id: v.id,
              name: v.name,
              value: v.value,
              priceOverride: v.priceOverride,
            }))}
          />

          {product.description && (
            <div className="mt-8 border-t border-rose-100 pt-8">
              <h2 className="text-lg font-semibold text-ink">Details</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-soft">
                {product.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading title="You may also love" />
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
