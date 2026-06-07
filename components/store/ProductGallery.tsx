"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const hasImages = images.length > 0;

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-rose-50">
        {hasImages ? (
          <Image
            src={images[active]}
            alt={title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-rose-100 to-mist-300/40">
            <span className="text-4xl">🌸</span>
            <span className="font-script text-2xl text-rose-700">{title}</span>
            <span className="text-[11px] uppercase tracking-widest text-ink-soft/70">
              product photo · 1200×1200
            </span>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar">
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                i === active ? "border-rose-500" : "border-transparent"
              }`}
            >
              <Image
                src={src}
                alt={`${title} ${i + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
