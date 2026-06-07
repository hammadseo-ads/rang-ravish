/**
 * Pure settings defaults & helpers — NO database import, so scripts and the
 * Edge runtime can use them without pulling in the db layer.
 */
export type SiteSettings = {
  brand_name: string;
  whatsapp_number: string;
  contact_phone: string;
  contact_email: string;
  instagram_url: string;
  facebook_url: string;
  tiktok_url: string;
  shipping_fee: string;
  free_shipping_threshold: string;
  announcement_bar: string;
  footer_about: string;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  brand_name: "Rang Ravish",
  whatsapp_number: "923000000000",
  contact_phone: "+92 300 0000000",
  contact_email: "hello@rangravish.com",
  instagram_url: "https://instagram.com/rangravish",
  facebook_url: "",
  tiktok_url: "",
  shipping_fee: "250",
  free_shipping_threshold: "5000",
  announcement_bar: "Handmade with love · Cash on Delivery across Pakistan",
  footer_about:
    "Rang Ravish creates delicate, handmade floral jewelry — each piece crafted by hand to feel like a little piece of spring.",
};

export function shippingFeeNumber(s: SiteSettings): number {
  const n = Number.parseInt(s.shipping_fee || "0", 10);
  return Number.isNaN(n) ? 0 : n;
}

export function freeShippingThreshold(s: SiteSettings): number {
  const n = Number.parseInt(s.free_shipping_threshold || "0", 10);
  return Number.isNaN(n) ? 0 : n;
}
