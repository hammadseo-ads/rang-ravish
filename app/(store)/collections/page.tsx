import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { collections } from "@/lib/schema";
import SectionHeading from "@/components/store/SectionHeading";
import CollectionCard from "@/components/store/CollectionCard";

export const dynamic = "force-dynamic";

export const metadata = { title: "Collections" };

export default async function CollectionsPage() {
  const all = await db
    .select()
    .from(collections)
    .where(eq(collections.isActive, true))
    .orderBy(asc(collections.sortOrder));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Explore"
        title="Our collections"
        subtitle="Handmade floral jewelry, grouped into little worlds of colour."
      />
      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {all.length > 0 ? (
          all.map((c) => <CollectionCard key={c.id} collection={c} />)
        ) : (
          <p className="col-span-full text-center text-ink-soft">
            No collections yet.
          </p>
        )}
      </div>
    </div>
  );
}
