import Link from "next/link";
import ImageFrame from "./ImageFrame";
import { formatPKR } from "@/lib/format";
import type { Product } from "@/lib/schema";

export default function ProductCard({ product }: { product: Product }) {
  const img = product.images?.[0] ?? null;
  const onSale =
    product.compareAtPrice && product.compareAtPrice > product.price;
  const soldOut = product.stockStatus === "out_of_stock";

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative">
        <ImageFrame
          src={img}
          alt={product.title}
          label={product.title}
          ratio="aspect-[4/5]"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {onSale && !soldOut && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-3 py-1 text-xs font-medium text-white shadow">
            Sale
          </span>
        )}
        {soldOut && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-white">
            Sold out
          </span>
        )}
      </div>
      <div className="mt-3 px-0.5">
        <h3 className="text-base font-medium text-ink transition-colors group-hover:text-rose-700">
          {product.title}
        </h3>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-semibold text-ink">
            {formatPKR(product.price)}
          </span>
          {onSale && (
            <span className="text-sm text-ink-soft/60 line-through">
              {formatPKR(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
