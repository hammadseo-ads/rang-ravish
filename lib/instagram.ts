/**
 * Instagram content shown on the site. Edit these arrays to change which
 * reels/posts appear. Use the full permalink (the URL of the reel/post).
 *
 * Note: a TRUE auto-updating "recent posts" feed needs the Instagram Graph API
 * or a free third-party widget (e.g. behold.so). These curated permalinks are
 * the simple, dependency-free approach and render Instagram's own media.
 */
export const INSTAGRAM_URL = "https://www.instagram.com/rangravish/";
export const INSTAGRAM_HANDLE = "rangravish";

/** Reels for the "Watch & shop / behind the scenes" video strip (chrome cropped out). */
export const INSTAGRAM_REELS: string[] = [
  "https://www.instagram.com/reel/DXOcYTFDc-e/",
  "https://www.instagram.com/reel/DX1YdzptVZv/",
  "https://www.instagram.com/reel/DXuP-gLDVKr/",
];

/** Posts/reels for the bottom "Follow us" feed grid (5 unique, real @rangravish). */
export const INSTAGRAM_FEED: string[] = [
  "https://www.instagram.com/reel/DYLuKIhohgD/",
  "https://www.instagram.com/reel/DYJcz7qqahM/",
  "https://www.instagram.com/reel/DXOcYTFDc-e/",
  "https://www.instagram.com/reel/DX1YdzptVZv/",
  "https://www.instagram.com/reel/DXuP-gLDVKr/",
];

/** Build the chrome-light embed URL for a permalink. */
export function toEmbedUrl(permalink: string): string {
  const base = permalink.split("?")[0];
  const withSlash = base.endsWith("/") ? base : base + "/";
  return withSlash + "embed/";
}
