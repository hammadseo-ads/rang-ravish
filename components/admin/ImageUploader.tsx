"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Uploads images to /api/upload (Vercel Blob) and keeps the resulting URLs in
 * a hidden input as JSON (multiple) or a plain string (single), so the parent
 * <form> submits them to the server action.
 */
export default function ImageUploader({
  name,
  initial = [],
  multiple = true,
}: {
  name: string;
  initial?: string[];
  multiple?: boolean;
}) {
  const [urls, setUrls] = useState<string[]>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setBusy(true);
    setError(null);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const body = new FormData();
        body.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        uploaded.push(data.url);
      }
      setUrls((prev) => (multiple ? [...prev, ...uploaded] : uploaded.slice(-1)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  function removeAt(i: number) {
    setUrls((prev) => prev.filter((_, idx) => idx !== i));
  }

  function move(i: number, dir: -1 | 1) {
    setUrls((prev) => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  const serialized = multiple ? JSON.stringify(urls) : (urls[0] ?? "");

  return (
    <div>
      <input type="hidden" name={name} value={serialized} />

      <div className="flex flex-wrap gap-3">
        {urls.map((url, i) => (
          <div
            key={url + i}
            className="group relative h-24 w-24 overflow-hidden rounded-xl border border-rose-200"
          >
            <Image src={url} alt="" fill sizes="96px" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/55 px-1 py-0.5 opacity-0 transition-opacity group-hover:opacity-100">
              {multiple && (
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  className="text-xs text-white"
                  aria-label="Move left"
                >
                  ←
                </button>
              )}
              <button
                type="button"
                onClick={() => removeAt(i)}
                className="text-xs text-white"
                aria-label="Remove"
              >
                ✕
              </button>
              {multiple && (
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  className="text-xs text-white"
                  aria-label="Move right"
                >
                  →
                </button>
              )}
            </div>
            {i === 0 && multiple && (
              <span className="absolute left-1 top-1 rounded bg-rose-600 px-1 text-[10px] text-white">
                Main
              </span>
            )}
          </div>
        ))}

        <label className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-rose-200 text-center text-xs text-ink-soft hover:border-rose-400">
          {busy ? "Uploading…" : "+ Add image"}
          <input
            type="file"
            accept="image/*"
            multiple={multiple}
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
            disabled={busy}
          />
        </label>
      </div>

      {error && <p className="mt-2 text-sm text-rose-700">{error}</p>}
      {multiple && urls.length > 0 && (
        <p className="mt-2 text-xs text-ink-soft">
          The first image is the main product photo. Hover to reorder or remove.
        </p>
      )}
    </div>
  );
}
