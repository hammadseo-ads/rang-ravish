import Image from "next/image";
import Link from "next/link";

export default function Logo({
  className = "",
  height = 44,
}: {
  className?: string;
  height?: number;
}) {
  return (
    <Link
      href="/"
      aria-label="Rang Ravish — home"
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src="/logo.jpg"
        alt="Rang Ravish"
        width={height}
        height={height}
        priority
        className="object-contain mix-blend-multiply"
        // Set both dimensions explicitly so Tailwind's preflight (img{height:auto})
        // doesn't override only one and trigger next/image's aspect-ratio warning.
        style={{ width: `${height}px`, height: `${height}px` }}
      />
    </Link>
  );
}
