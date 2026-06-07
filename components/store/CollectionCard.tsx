import Link from "next/link";
import ImageFrame from "./ImageFrame";
import type { Collection } from "@/lib/schema";

export default function CollectionCard({
  collection,
}: {
  collection: Collection;
}) {
  return (
    <Link href={`/collections/${collection.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl">
        <ImageFrame
          src={collection.imageUrl}
          alt={collection.name}
          label={collection.name}
          ratio="aspect-[3/4]"
          sizes="(max-width: 640px) 50vw, 25vw"
          rounded="rounded-2xl"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-center">
          <h3 className="text-lg font-semibold text-white drop-shadow-sm">
            {collection.name}
          </h3>
          <span className="mt-1 inline-block text-xs font-medium uppercase tracking-widest text-white/85">
            Shop now →
          </span>
        </div>
      </div>
    </Link>
  );
}
