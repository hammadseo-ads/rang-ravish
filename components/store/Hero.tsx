import Link from "next/link";
import Image from "next/image";
import type { Banner } from "@/lib/schema";

/**
 * Conversion-focused hero. Mobile: image with content anchored to the bottom
 * over a soft gradient (never clipped by the header). Desktop: content overlaid
 * on the left.
 */
export default function Hero({ banner }: { banner?: Banner }) {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[80svh] min-h-[470px] max-h-[640px] sm:h-auto sm:min-h-0 sm:aspect-[16/7]">
        {banner?.imageUrl ? (
          <Image
            src={banner.imageUrl}
            alt={banner.title ?? "Rang Ravish handmade jewelry"}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-rose-200 via-rose-100 to-mist-300/50">
            <div className="text-center">
              <p className="font-script text-3xl text-rose-700">
                Home Hero Banner
              </p>
              <p className="text-xs uppercase tracking-widest text-ink-soft/70">
                3000 × 1300 px · landscape
              </p>
            </div>
          </div>
        )}

        {/* Readability gradient: from bottom on mobile, from left on desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/55 to-transparent sm:bg-gradient-to-r sm:from-cream/85 sm:via-cream/35 sm:to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 mx-auto flex max-w-7xl items-end px-5 pb-7 sm:items-center sm:px-10 sm:pb-0">
          <div className="w-full max-w-md">
            <p className="font-script text-2xl text-rose-700 sm:text-3xl">
              Handmade floral jewelry
            </p>
            <h1 className="mt-1 text-[2rem] font-semibold leading-[1.1] text-ink sm:text-5xl">
              {banner?.title ?? "Wear a little piece of spring"}
            </h1>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-soft sm:mt-4 sm:text-lg">
              {banner?.subtitle ??
                "Delicate, one-of-a-kind pieces — crafted by hand and delivered to your door."}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={banner?.ctaHref ?? "/collections"}
                className="rounded-full bg-rose-600 px-7 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-rose-600/25 transition-colors hover:bg-rose-700"
              >
                {banner?.ctaLabel ?? "Shop the collection"}
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-rose-300 bg-cream/70 px-7 py-3.5 text-center text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50"
              >
                Our story
              </Link>
            </div>

            {/* Trust microcopy */}
            <p className="mt-4 text-xs font-medium tracking-wide text-ink-soft">
              Cash on Delivery · Handmade to order · Ships Pakistan-wide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
