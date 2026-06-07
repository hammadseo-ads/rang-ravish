import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Vercel Blob public URLs
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      // Allow common placeholder/CDN hosts used in seed data
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
