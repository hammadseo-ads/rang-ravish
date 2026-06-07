import { toEmbedUrl } from "@/lib/instagram";

/**
 * Renders an Instagram reel/post via its /embed/ URL inside a clipping frame
 * that crops out the profile header and the like/comment/caption bar, leaving
 * just the media. A small corner button links out to Instagram.
 */
export default function InstagramMedia({
  permalink,
  variant = "reel",
}: {
  permalink: string;
  variant?: "reel" | "post";
}) {
  return (
    <div className={`ig-clip ig-clip--${variant}`}>
      <iframe
        src={toEmbedUrl(permalink)}
        title="Instagram"
        loading="lazy"
        scrolling="no"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
      />
      <a
        href={permalink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open on Instagram"
        className="ig-clip__link"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}
