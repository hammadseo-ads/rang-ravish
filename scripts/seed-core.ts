/**
 * Shared seeding logic, used by both:
 *   • scripts/seed.ts        (Neon / production)
 *   • scripts/local-setup.ts (offline PGlite)
 * Takes an already-connected Drizzle `db` so we don't open two connections.
 */
import bcrypt from "bcryptjs";
import { count } from "drizzle-orm";
import {
  users,
  settings,
  collections,
  products,
  productVariants,
  banners,
  navItems,
  footerLinks,
} from "../lib/schema";
import { DEFAULT_SETTINGS } from "../lib/settings-defaults";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function seed(db: any) {
  console.log("🌱 Seeding Rang Ravish…");

  // ── Admin user ──
  const email = (process.env.ADMIN_EMAIL || "admin@rangravish.com")
    .trim()
    .toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "ChangeThisPassword123!";
  const name = process.env.ADMIN_NAME || "Rang Ravish Admin";
  const passwordHash = await bcrypt.hash(password, 10);

  await db
    .insert(users)
    .values({ email, passwordHash, name, role: "admin" })
    .onConflictDoUpdate({ target: users.email, set: { passwordHash, name } });
  console.log(`  ✓ Admin user: ${email}`);

  // ── Settings ──
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await db
      .insert(settings)
      .values({ key, value })
      .onConflictDoNothing({ target: settings.key });
  }
  console.log("  ✓ Default settings");

  // ── Navigation ──
  const navCount = (await db.select({ c: count() }).from(navItems))[0].c;
  if (Number(navCount) === 0) {
    await db.insert(navItems).values([
      { label: "Home", href: "/", sortOrder: 0 },
      { label: "Bracelets", href: "/collections/bracelets", sortOrder: 1 },
      { label: "Rings", href: "/collections/rings", sortOrder: 2 },
      { label: "Earrings", href: "/collections/earrings", sortOrder: 3 },
      { label: "All Jewelry", href: "/collections", sortOrder: 4 },
      { label: "About", href: "/about", sortOrder: 5 },
      { label: "Contact", href: "/contact", sortOrder: 6 },
    ]);
    console.log("  ✓ Navigation menu");
  }

  // ── Footer ──
  const footerCount = (await db.select({ c: count() }).from(footerLinks))[0].c;
  if (Number(footerCount) === 0) {
    await db.insert(footerLinks).values([
      { groupLabel: "Shop", label: "All Jewelry", href: "/collections", sortOrder: 0 },
      { groupLabel: "Shop", label: "Bracelets", href: "/collections/bracelets", sortOrder: 1 },
      { groupLabel: "Shop", label: "Rings", href: "/collections/rings", sortOrder: 2 },
      { groupLabel: "Shop", label: "Earrings", href: "/collections/earrings", sortOrder: 3 },
      { groupLabel: "Help", label: "Contact us", href: "/contact", sortOrder: 0 },
      { groupLabel: "Help", label: "Our story", href: "/about", sortOrder: 1 },
      { groupLabel: "Help", label: "Shipping & COD", href: "/contact", sortOrder: 2 },
    ]);
    console.log("  ✓ Footer links");
  }

  // ── Banners ──
  const bannerCount = (await db.select({ c: count() }).from(banners))[0].c;
  if (Number(bannerCount) === 0) {
    await db.insert(banners).values([
      {
        imageUrl: "/images/hero-home.png",
        title: "Wear a little piece of spring",
        subtitle:
          "Handmade floral jewelry, crafted by hand — delicate, dreamy and one of a kind.",
        ctaLabel: "Shop the collection",
        ctaHref: "/collections",
        align: "left",
        sortOrder: 0,
        isActive: true,
      },
      {
        imageUrl: "/images/promo-1.png",
        title: "New: Spring Blossoms",
        ctaLabel: "Explore",
        ctaHref: "/collections/bracelets",
        align: "left",
        sortOrder: 1,
        isActive: true,
      },
      {
        imageUrl: "/images/promo-2.png",
        title: "Gift-ready & made with love",
        ctaLabel: "Find a gift",
        ctaHref: "/collections/sets",
        align: "left",
        sortOrder: 2,
        isActive: true,
      },
    ]);
    console.log("  ✓ Banners");
  }

  // ── Catalog — only once ──
  const productCount = (await db.select({ c: count() }).from(products))[0].c;
  if (Number(productCount) > 0) {
    console.log("  • Catalog already present — skipping sample products.");
    console.log("✅ Done.");
    return;
  }

  const collectionRows = await db
    .insert(collections)
    .values([
      {
        name: "Bracelets",
        slug: "bracelets",
        description:
          "Delicate floral wire bracelets — soft petals and tiny blooms for your wrist.",
        imageUrl: "/images/collection-bracelets.png",
        sortOrder: 0,
        isFeatured: true,
      },
      {
        name: "Rings",
        slug: "rings",
        description: "Dainty handmade flower rings, adjustable to fit.",
        imageUrl: "/images/collection-rings.png",
        sortOrder: 1,
        isFeatured: true,
      },
      {
        name: "Earrings",
        slug: "earrings",
        description: "Butterfly and blossom earrings with freshwater pearls.",
        imageUrl: "/images/collection-earrings.png",
        sortOrder: 2,
        isFeatured: true,
      },
      {
        name: "Sets",
        slug: "sets",
        description: "Matching sets — the perfect handmade gift.",
        imageUrl: "/images/collection-sets.png",
        sortOrder: 3,
        isFeatured: true,
      },
    ])
    .returning({ id: collections.id, slug: collections.slug });

  const bySlug: Record<string, number> = Object.fromEntries(
    collectionRows.map((c: { id: number; slug: string }) => [c.slug, c.id]),
  );

  const sampleProducts: {
    title: string;
    slug: string;
    description: string;
    price: number;
    compareAtPrice?: number;
    collection: string;
    featured?: boolean;
    images?: string[];
    variants?: { name: string; value: string }[];
  }[] = [
    {
      title: "Cherry Blossom Wire Bracelet",
      slug: "cherry-blossom-wire-bracelet",
      description:
        "A hand-shaped golden wire bracelet trailing tiny pink cherry blossoms and a delicate butterfly. Adjustable, lightweight and made to order.",
      price: 2200,
      compareAtPrice: 2800,
      collection: "bracelets",
      featured: true,
      images: ["/images/collection-bracelets.png"],
      variants: [
        { name: "Color", value: "Pink Blossom" },
        { name: "Color", value: "Lavender" },
        { name: "Color", value: "Mixed" },
      ],
    },
    {
      title: "Forest Whisper Bracelet",
      slug: "forest-whisper-bracelet",
      description:
        "Soft green glass beads and white flowers on a fine golden vine — like a walk through a spring garden.",
      price: 2400,
      collection: "bracelets",
      featured: true,
      images: ["/images/promo-1.png"],
      variants: [
        { name: "Color", value: "Sage Green" },
        { name: "Color", value: "Ivory" },
      ],
    },
    {
      title: "Pearl Petal Ring",
      slug: "pearl-petal-ring",
      description:
        "A single carved flower with a freshwater pearl centre on an adjustable band.",
      price: 1200,
      collection: "rings",
      featured: true,
      images: ["/images/collection-rings.png"],
      variants: [
        { name: "Color", value: "White" },
        { name: "Color", value: "Blush" },
      ],
    },
    {
      title: "Wildflower Adjustable Ring",
      slug: "wildflower-adjustable-ring",
      description:
        "Tiny handmade wildflowers clustered on a dainty adjustable ring.",
      price: 1350,
      collection: "rings",
      featured: false,
    },
    {
      title: "Butterfly & Pearl Earrings",
      slug: "butterfly-pearl-earrings",
      description:
        "Ethereal organza butterflies paired with luminous freshwater pearls.",
      price: 1800,
      collection: "earrings",
      featured: true,
      images: ["/images/collection-earrings.png"],
      variants: [
        { name: "Color", value: "Blue" },
        { name: "Color", value: "Silver" },
      ],
    },
    {
      title: "Blossom Drop Earrings",
      slug: "blossom-drop-earrings",
      description: "Delicate flower drops that catch the light with every move.",
      price: 1600,
      collection: "earrings",
      featured: false,
    },
    {
      title: "Spring Garden Gift Set",
      slug: "spring-garden-gift-set",
      description:
        "A matching bracelet and ring set, gift-wrapped and ready to give.",
      price: 3800,
      compareAtPrice: 4400,
      collection: "sets",
      featured: true,
      images: ["/images/promo-2.png", "/images/collection-sets.png"],
    },
    {
      title: "Ocean Pearl Set",
      slug: "ocean-pearl-set",
      description:
        "Cool-toned blue blossoms and pearls — a bracelet and earrings duo.",
      price: 4200,
      collection: "sets",
      featured: false,
    },
  ];

  for (const p of sampleProducts) {
    const [row] = await db
      .insert(products)
      .values({
        title: p.title,
        slug: p.slug,
        description: p.description,
        price: p.price,
        compareAtPrice: p.compareAtPrice ?? null,
        collectionId: bySlug[p.collection],
        images: p.images ?? [],
        isActive: true,
        isFeatured: p.featured ?? false,
      })
      .returning({ id: products.id });

    if (p.variants?.length) {
      await db.insert(productVariants).values(
        p.variants.map((v, i) => ({
          productId: row.id,
          name: v.name,
          value: v.value,
          sortOrder: i,
        })),
      );
    }
  }
  console.log(`  ✓ ${sampleProducts.length} sample products`);
  console.log("✅ Done. Log in at /admin/login");
}
