import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { collections, products, productVariants } from "@/lib/schema";
import ProductForm from "@/components/admin/ProductForm";
import { updateProduct } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit product" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const productId = Number.parseInt(id, 10);
  if (Number.isNaN(productId)) notFound();

  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, productId))
    .limit(1);
  if (!product) notFound();

  const [cols, variants] = await Promise.all([
    db
      .select({ id: collections.id, name: collections.name })
      .from(collections)
      .orderBy(asc(collections.sortOrder)),
    db
      .select()
      .from(productVariants)
      .where(eq(productVariants.productId, productId))
      .orderBy(asc(productVariants.sortOrder)),
  ]);

  return (
    <div>
      <Link href="/admin/products" className="text-sm text-rose-700 hover:underline">
        ← Back to products
      </Link>
      <h1 className="mt-3 text-2xl font-semibold text-ink">Edit product</h1>
      <div className="mt-6">
        <ProductForm
          action={updateProduct}
          collections={cols}
          product={{
            id: product.id,
            title: product.title,
            slug: product.slug,
            description: product.description,
            price: product.price,
            compareAtPrice: product.compareAtPrice,
            collectionId: product.collectionId,
            images: product.images ?? [],
            stockStatus: product.stockStatus,
            isActive: product.isActive,
            isFeatured: product.isFeatured,
            variants: variants.map((v) => ({
              name: v.name,
              value: v.value,
              priceOverride: v.priceOverride,
            })),
          }}
        />
      </div>
    </div>
  );
}
