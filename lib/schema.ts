import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  varchar,
  index,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/**
 * All prices are stored as INTEGERS in PKR rupees (whole rupees, not paisa).
 * Pakistani jewelry pricing is in whole rupees, so this keeps maths exact and simple.
 */

// ── Admin users ────────────────────────────────────────────────
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  role: varchar("role", { length: 20 }).notNull().default("admin"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ── Collections ────────────────────────────────────────────────
export const collections = pgTable("collections", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  description: text("description"),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  isFeatured: boolean("is_featured").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ── Products ───────────────────────────────────────────────────
export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 220 }).notNull().unique(),
    description: text("description"),
    price: integer("price").notNull().default(0), // PKR rupees
    compareAtPrice: integer("compare_at_price"), // optional "was" price
    collectionId: integer("collection_id").references(() => collections.id, {
      onDelete: "set null",
    }),
    images: jsonb("images").$type<string[]>().notNull().default([]),
    stockStatus: varchar("stock_status", { length: 20 })
      .notNull()
      .default("in_stock"), // in_stock | out_of_stock
    isActive: boolean("is_active").notNull().default(true),
    isFeatured: boolean("is_featured").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => ({
    collectionIdx: index("products_collection_idx").on(t.collectionId),
  }),
);

// ── Product variants (e.g. Size / Color / Material) ────────────
export const productVariants = pgTable(
  "product_variants",
  {
    id: serial("id").primaryKey(),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 80 }).notNull(), // e.g. "Color"
    value: varchar("value", { length: 120 }).notNull(), // e.g. "Pink Blossom"
    priceOverride: integer("price_override"), // optional per-variant price
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => ({
    productIdx: index("variants_product_idx").on(t.productId),
  }),
);

// ── Orders (Cash on Delivery) ──────────────────────────────────
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: varchar("order_number", { length: 30 }).notNull().unique(),
  customerName: varchar("customer_name", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  email: varchar("email", { length: 255 }),
  address: text("address").notNull(),
  city: varchar("city", { length: 120 }).notNull(),
  notes: text("notes"),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  // pending → confirmed → shipped → delivered ; or cancelled
  subtotal: integer("subtotal").notNull().default(0),
  shippingFee: integer("shipping_fee").notNull().default(0),
  total: integer("total").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ── Order line items (snapshots) ───────────────────────────────
export const orderItems = pgTable(
  "order_items",
  {
    id: serial("id").primaryKey(),
    orderId: integer("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: integer("product_id").references(() => products.id, {
      onDelete: "set null",
    }),
    titleSnapshot: varchar("title_snapshot", { length: 220 }).notNull(),
    variantSnapshot: varchar("variant_snapshot", { length: 200 }),
    imageSnapshot: text("image_snapshot"),
    unitPrice: integer("unit_price").notNull(),
    quantity: integer("quantity").notNull(),
    lineTotal: integer("line_total").notNull(),
  },
  (t) => ({
    orderIdx: index("order_items_order_idx").on(t.orderId),
  }),
);

// ── Homepage banners ───────────────────────────────────────────
export const banners = pgTable("banners", {
  id: serial("id").primaryKey(),
  imageUrl: text("image_url"),
  title: varchar("title", { length: 200 }),
  subtitle: text("subtitle"),
  ctaLabel: varchar("cta_label", { length: 80 }),
  ctaHref: varchar("cta_href", { length: 300 }),
  align: varchar("align", { length: 10 }).notNull().default("left"), // left | center | right
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
});

// ── Navigation (top menu) ──────────────────────────────────────
export const navItems = pgTable("nav_items", {
  id: serial("id").primaryKey(),
  label: varchar("label", { length: 80 }).notNull(),
  href: varchar("href", { length: 300 }).notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
});

// ── Footer links (grouped) ─────────────────────────────────────
export const footerLinks = pgTable("footer_links", {
  id: serial("id").primaryKey(),
  groupLabel: varchar("group_label", { length: 80 }).notNull(), // e.g. "Shop"
  label: varchar("label", { length: 80 }).notNull(),
  href: varchar("href", { length: 300 }).notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

// ── Key/value site settings ────────────────────────────────────
export const settings = pgTable("settings", {
  key: varchar("key", { length: 80 }).primaryKey(),
  value: text("value"),
});

// ── Relations ──────────────────────────────────────────────────
export const collectionsRelations = relations(collections, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  collection: one(collections, {
    fields: [products.collectionId],
    references: [collections.id],
  }),
  variants: many(productVariants),
}));

export const productVariantsRelations = relations(productVariants, ({ one }) => ({
  product: one(products, {
    fields: [productVariants.productId],
    references: [products.id],
  }),
}));

export const ordersRelations = relations(orders, ({ many }) => ({
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
}));

// ── Inferred types ─────────────────────────────────────────────
export type User = typeof users.$inferSelect;
export type Collection = typeof collections.$inferSelect;
export type Product = typeof products.$inferSelect;
export type ProductVariant = typeof productVariants.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type Banner = typeof banners.$inferSelect;
export type NavItem = typeof navItems.$inferSelect;
export type FooterLink = typeof footerLinks.$inferSelect;
export type Setting = typeof settings.$inferSelect;

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";
