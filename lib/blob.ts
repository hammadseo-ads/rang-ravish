import "server-only";

/**
 * Image storage with two backends:
 *
 *  • If BLOB_READ_WRITE_TOKEN is set → Vercel Blob (production / Vercel).
 *  • Otherwise (offline local dev) → save into public/uploads and return a
 *    local /uploads/... URL, so admin image upload works with zero config.
 */

function safeExt(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase() || "jpg";
  return ext.replace(/[^a-z0-9]/g, "") || "jpg";
}

export async function uploadImage(file: File): Promise<string> {
  const ext = safeExt(file.name);
  const filename = `product-${Date.now()}-${Math.round(
    file.size % 100000,
  )}.${ext}`;

  // ── Vercel Blob (production) ──
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`products/${filename}`, file, {
      access: "public",
      addRandomSuffix: true,
    });
    return blob.url;
  }

  // ── Local filesystem fallback (offline dev) ──
  const { writeFile, mkdir } = await import("node:fs/promises");
  const path = await import("node:path");
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, filename), bytes);
  return `/uploads/${filename}`;
}

export async function deleteImage(url: string): Promise<void> {
  try {
    if (url.includes("blob.vercel-storage.com") && process.env.BLOB_READ_WRITE_TOKEN) {
      const { del } = await import("@vercel/blob");
      await del(url);
    } else if (url.startsWith("/uploads/")) {
      const { unlink } = await import("node:fs/promises");
      const path = await import("node:path");
      await unlink(path.join(process.cwd(), "public", url)).catch(() => {});
    }
  } catch {
    // best-effort
  }
}
