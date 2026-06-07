import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { collections } from "@/lib/schema";
import CollectionForm from "@/components/admin/CollectionForm";
import { updateCollection } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit collection" };

export default async function EditCollectionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cid = Number.parseInt(id, 10);
  if (Number.isNaN(cid)) notFound();

  const [collection] = await db
    .select()
    .from(collections)
    .where(eq(collections.id, cid))
    .limit(1);
  if (!collection) notFound();

  return (
    <div>
      <Link href="/admin/collections" className="text-sm text-rose-700 hover:underline">
        ← Back to collections
      </Link>
      <h1 className="mt-3 text-2xl font-semibold text-ink">Edit collection</h1>
      <div className="mt-6">
        <CollectionForm action={updateCollection} collection={collection} />
      </div>
    </div>
  );
}
