import Link from "next/link";
import ImageFrame from "@/components/store/ImageFrame";
import SectionHeading from "@/components/store/SectionHeading";

export const metadata = { title: "Our Story" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="font-script text-3xl text-rose-600">Our story</p>
        <h1 className="mt-1 text-4xl font-semibold text-ink sm:text-5xl">
          <span className="brush-underline">Rang Ravish</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Rang Ravish began with a love for tiny, delicate things — pressed
          petals, glass beads, and the quiet joy of making something by hand.
          Every bracelet, ring and pair of earrings is shaped one wire at a
          time, so the piece you wear is truly one of a kind.
        </p>
      </div>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
        <ImageFrame
          src="/images/story-studio.png"
          alt="Handmade in our studio"
          label="About — studio / hands at work"
          ratio="aspect-[4/3]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div>
          <SectionHeading
            align="left"
            title="Handmade, with intention"
            subtitle="We work in small batches with carefully chosen materials — wire that holds its shape, beads that catch the light, and floral details inspired by the changing seasons."
          />
          <ul className="mt-6 space-y-3 text-ink-soft">
            <li>🌸 Each piece handcrafted to order</li>
            <li>🤍 Thoughtfully sourced materials</li>
            <li>📦 Cash on Delivery across Pakistan</li>
            <li>🎁 Arrives in gift-ready packaging</li>
          </ul>
        </div>
      </div>

      <div className="mt-16 rounded-2xl bg-blush p-10 text-center">
        <h2 className="text-2xl font-semibold text-ink">
          Ready to find your favourite?
        </h2>
        <Link
          href="/collections"
          className="mt-6 inline-block rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-700"
        >
          Explore the collections
        </Link>
      </div>
    </div>
  );
}
