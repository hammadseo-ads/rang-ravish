import type { Metadata } from "next";
import { Cormorant_Garamond, Dancing_Script, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rang Ravish — Handmade Floral Jewelry",
    template: "%s · Rang Ravish",
  },
  description:
    "Delicate, handmade floral jewelry crafted by hand. Bracelets, rings, earrings & more. Cash on Delivery across Pakistan.",
  metadataBase: new URL("https://rangravish.com"),
  openGraph: {
    title: "Rang Ravish — Handmade Floral Jewelry",
    description:
      "Delicate, handmade floral jewelry crafted by hand. Cash on Delivery across Pakistan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${dancing.variable} ${inter.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
