import Link from "next/link";
import CollectionForm from "@/components/admin/CollectionForm";
import { createCollection } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "New collection" };

export default function NewCollectionPage() {
  return (
    <div>
      <Link href="/admin/collections" className="text-sm text-rose-700 hover:underline">
        ← Back to collections
      </Link>
      <h1 className="mt-3 text-2xl font-semibold text-ink">New collection</h1>
      <div className="mt-6">
        <CollectionForm action={createCollection} />
      </div>
    </div>
  );
}
