import Image from "next/image";

/**
 * Renders a real image when `src` is set, otherwise a labelled, on-brand
 * placeholder that names the image slot + recommended ratio. The labels map
 * 1:1 to IMAGES.md so the design is built around real image slots.
 */
export default function ImageFrame({
  src,
  alt,
  label,
  ratio = "aspect-[4/5]",
  sizes,
  priority = false,
  className = "",
  rounded = "rounded-2xl",
}: {
  src?: string | null;
  alt: string;
  label?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${rounded} ${ratio} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(max-width: 768px) 50vw, 25vw"}
          priority={priority}
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-rose-100 via-rose-50 to-mist-300/40 p-4 text-center">
          <span className="text-3xl">🌸</span>
          <span className="font-script text-xl text-rose-700">
            {label ?? "Image"}
          </span>
          <span className="text-[11px] uppercase tracking-widest text-ink-soft/70">
            image goes here
          </span>
        </div>
      )}
    </div>
  );
}
