import Link from "next/link";
import { and, asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { banners, collections, products } from "@/lib/schema";
import Hero from "@/components/store/Hero";
import FeatureBar from "@/components/store/FeatureBar";
import SectionHeading from "@/components/store/SectionHeading";
import CollectionCard from "@/components/store/CollectionCard";
import ProductCard from "@/components/store/ProductCard";
import ImageFrame from "@/components/store/ImageFrame";
import InstagramMedia from "@/components/store/InstagramMedia";
import {
  INSTAGRAM_REELS,
  INSTAGRAM_FEED,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from "@/lib/instagram";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [activeBanners, featuredCollections, featuredProducts] =
    await Promise.all([
      db
        .select()
        .from(banners)
        .where(eq(banners.isActive, true))
        .orderBy(asc(banners.sortOrder)),
      db
        .select()
        .from(collections)
        .where(
          and(eq(collections.isActive, true), eq(collections.isFeatured, true)),
        )
        .orderBy(asc(collections.sortOrder))
        .limit(4),
      db
        .select()
        .from(products)
        .where(and(eq(products.isActive, true), eq(products.isFeatured, true)))
        .orderBy(desc(products.createdAt))
        .limit(8),
    ]);

  const hero = activeBanners[0];
  const promoBanners = activeBanners.slice(1, 3);

  return (
    <div className="fade-up">
      <Hero banner={hero} />
      <FeatureBar />

      {/* Featured collections */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Find your favourite"
          title="Shop by collection"
          subtitle="From cherry-blossom pinks to forest greens — explore our handmade floral worlds."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {featuredCollections.length > 0 ? (
            featuredCollections.map((c) => (
              <CollectionCard key={c.id} collection={c} />
            ))
          ) : (
            <p className="col-span-full text-center text-ink-soft">
              No collections yet — add some in the admin panel.
            </p>
          )}
        </div>
      </section>

      {/* Promo banners (secondary image slots) */}
      {promoBanners.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            {promoBanners.map((b) => (
              <Link
                key={b.id}
                href={b.ctaHref ?? "/collections"}
                className="group relative block overflow-hidden rounded-2xl"
              >
                <ImageFrame
                  src={b.imageUrl}
                  alt={b.title ?? "Promotion"}
                  label={b.title ?? "Promo banner"}
                  ratio="aspect-[16/9]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-semibold text-white">
                    {b.title}
                  </h3>
                  {b.ctaLabel && (
                    <span className="mt-1 inline-block text-sm font-medium text-white/90">
                      {b.ctaLabel} →
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Watch & shop — Instagram reels (chrome cropped out) */}
      {INSTAGRAM_REELS.length > 0 && (
        <section className="bg-blush">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <SectionHeading
              eyebrow="Behind the scenes"
              title="Watch it come to life"
              subtitle="A peek into how each handmade piece is made. Tap a video to play."
            />
            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
              {INSTAGRAM_REELS.map((url, i) => (
                <InstagramMedia key={i} permalink={url} variant="reel" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bestsellers */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Loved by you"
          title="Bestsellers"
          subtitle="Our most-adored handmade pieces, ready to ship."
        />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {featuredProducts.length > 0 ? (
            featuredProducts.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <p className="col-span-full text-center text-ink-soft">
              No products yet — add some in the admin panel.
            </p>
          )}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/collections"
            className="inline-block rounded-full border border-rose-300 px-8 py-3 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50"
          >
            View all jewelry
          </Link>
        </div>
      </section>

      {/* Brand story */}
      <section className="bg-blush">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ImageFrame
            src="/images/story-studio.png"
            alt="Handmade in the Rang Ravish studio"
            label="Brand story / studio photo"
            ratio="aspect-[4/3]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Tiny blossoms, made by hand"
              subtitle="Every Rang Ravish piece begins as a single wire and a handful of delicate petals. We shape, twist and set each flower by hand — so the jewelry you wear is truly one of a kind."
            />
            <Link
              href="/about"
              className="mt-6 inline-block rounded-full bg-rose-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-700"
            >
              Read our story
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram feed — recent posts */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow={`@${INSTAGRAM_HANDLE}`}
          title="Follow us on Instagram"
          subtitle="Peek into our world of handmade blossoms — and tag us in yours 🌸"
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {INSTAGRAM_FEED.map((url, n) => (
            <InstagramMedia key={n} permalink={url} variant="post" />
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-700"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Follow @{INSTAGRAM_HANDLE}
          </a>
        </div>
      </section>
    </div>
  );
}
