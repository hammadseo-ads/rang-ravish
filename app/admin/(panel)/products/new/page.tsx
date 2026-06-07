import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { collections } from "@/lib/schema";
import ProductForm from "@/components/admin/ProductForm";
import { createProduct } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "New product" };

export default async function NewProductPage() {
  const cols = await db
    .select({ id: collections.id, name: collections.name })
    .from(collections)
    .orderBy(asc(collections.sortOrder));

  return (
    <div>
      <Link href="/admin/products" className="text-sm text-rose-700 hover:underline">
        ← Back to products
      </Link>
      <h1 className="mt-3 text-2xl font-semibold text-ink">New product</h1>
      <div className="mt-6">
        <ProductForm action={createProduct} collections={cols} />
      </div>
    </div>
  );
}
