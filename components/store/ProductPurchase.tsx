"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { formatPKR } from "@/lib/format";
import Icon from "./Icon";

type VariantRow = {
  id: number;
  name: string;
  value: string;
  priceOverride: number | null;
};

type ProductLite = {
  id: number;
  slug: string;
  title: string;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  stockStatus: string;
};

const TRUST = [
  { icon: "handmade", label: "Handmade to order" },
  { icon: "bloom", label: "Made with love" },
  { icon: "gift", label: "Gift-ready packaging" },
  { icon: "exchange", label: "Easy exchange" },
];

export default function ProductPurchase({
  product,
  variants,
}: {
  product: ProductLite;
  variants: VariantRow[];
}) {
  const router = useRouter();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const soldOut = product.stockStatus === "out_of_stock";

  const groups = useMemo(() => {
    const map = new Map<string, VariantRow[]>();
    for (const v of variants) {
      if (!map.has(v.name)) map.set(v.name, []);
      map.get(v.name)!.push(v);
    }
    return Array.from(map.entries()).map(([name, values]) => ({ name, values }));
  }, [variants]);

  const [selected, setSelected] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    const seen = new Set<string>();
    for (const v of variants) {
      if (!seen.has(v.name)) {
        init[v.name] = v.id;
        seen.add(v.name);
      }
    }
    return init;
  });

  const selectedVariants = useMemo(
    () => variants.filter((v) => selected[v.name] === v.id),
    [variants, selected],
  );

  const unitPrice = useMemo(() => {
    const overrides = selectedVariants
      .map((v) => v.priceOverride)
      .filter((n): n is number => typeof n === "number");
    return overrides.length > 0 ? Math.max(...overrides) : product.price;
  }, [selectedVariants, product.price]);

  const variantLabel = selectedVariants
    .map((v) => `${v.name}: ${v.value}`)
    .join(" / ");

  function handleAdd(goToCheckout: boolean) {
    add({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      image: product.images[0] ?? null,
      unitPrice,
      variant: variantLabel || null,
      quantity: qty,
    });
    if (goToCheckout) {
      router.push("/checkout");
    } else {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  }

  const onSale = !!product.compareAtPrice && product.compareAtPrice > unitPrice;
  const saving = onSale ? product.compareAtPrice! - unitPrice : 0;
  const savePct = onSale
    ? Math.round((saving / product.compareAtPrice!) * 100)
    : 0;

  return (
    <div>
      {/* Price + savings */}
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-2xl font-semibold text-ink">
          {formatPKR(unitPrice)}
        </span>
        {onSale && (
          <>
            <span className="text-lg text-ink-soft/60 line-through">
              {formatPKR(product.compareAtPrice)}
            </span>
            <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-700">
              Save {formatPKR(saving)} ({savePct}% off)
            </span>
          </>
        )}
      </div>

      {/* Stock line */}
      <p className="mt-2 text-sm">
        {soldOut ? (
          <span className="font-medium text-ink-soft">Currently sold out</span>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            In stock — ready to make &amp; ship
          </span>
        )}
      </p>

      {/* Variant groups */}
      {groups.map((g) => (
        <div key={g.name} className="mt-6">
          <p className="text-sm font-medium text-ink">{g.name}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {g.values.map((v) => {
              const isSel = selected[g.name] === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setSelected((s) => ({ ...s, [g.name]: v.id }))}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    isSel
                      ? "border-rose-500 bg-rose-50 text-rose-700"
                      : "border-rose-200 text-ink-soft hover:border-rose-300"
                  }`}
                >
                  {v.value}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Quantity */}
      <div className="mt-6">
        <p className="text-sm font-medium text-ink">Quantity</p>
        <div className="mt-2 inline-flex items-center rounded-full border border-rose-200">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-4 py-2 text-lg text-ink-soft hover:text-rose-700"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-10 text-center text-sm font-medium">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="px-4 py-2 text-lg text-ink-soft hover:text-rose-700"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* Actions (inline) */}
      <div className="mt-7 flex flex-col gap-3">
        <button
          disabled={soldOut}
          onClick={() => handleAdd(false)}
          className="rounded-full bg-rose-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/20 transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:bg-ink/30"
        >
          {soldOut ? "Sold out" : added ? "Added to cart ✓" : "Add to cart"}
        </button>
        <button
          disabled={soldOut}
          onClick={() => handleAdd(true)}
          className="rounded-full border border-rose-300 px-8 py-3.5 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buy now — Cash on Delivery
        </button>
      </div>

      {/* Trust row with custom icons */}
      <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-blush p-4">
        {TRUST.map((t) => (
          <div key={t.icon} className="flex items-center gap-2.5">
            <Icon name={t.icon} size={32} />
            <span className="text-sm font-medium text-ink">{t.label}</span>
          </div>
        ))}
      </div>

      {/* Delivery note */}
      <p className="mt-4 text-sm text-ink-soft">
        <span className="font-medium text-ink">Cash on Delivery</span> · ships
        across Pakistan. Handmade just for you in 2–4 days, then dispatched —
        we&apos;ll call to confirm your order first.
      </p>

      {/* Sticky mobile add-to-cart bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rose-100 bg-cream/95 px-4 py-3 backdrop-blur sm:hidden">
        <div className="flex items-center gap-3">
          <div className="leading-tight">
            <p className="text-base font-semibold text-ink">
              {formatPKR(unitPrice)}
            </p>
            {onSale && (
              <p className="text-xs text-rose-700">{savePct}% off</p>
            )}
          </div>
          <button
            disabled={soldOut}
            onClick={() => handleAdd(false)}
            className="flex-1 rounded-full bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-700 disabled:bg-ink/30"
          >
            {soldOut ? "Sold out" : added ? "Added ✓" : "Add to cart"}
          </button>
          {/* spacer so the button never sits under the WhatsApp button */}
          <span className="w-12 shrink-0" aria-hidden />
        </div>
      </div>
    </div>
  );
}
