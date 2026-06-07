/**
 * Renders a brand icon from /public/icons/{name}.png as a CSS background.
 * Using background-image (not <img>) means a missing file degrades to empty
 * space — never a broken-image glyph — with no JS/hydration timing issues.
 * Works in both server and client components.
 */
export default function Icon({
  name,
  size = 44,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-center bg-no-repeat ${className}`}
      style={{
        width: size,
        height: size,
        backgroundImage: `url(/icons/${name}.png)`,
        backgroundSize: "contain",
      }}
    />
  );
}
