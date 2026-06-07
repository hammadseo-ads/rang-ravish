# Rang Ravish — Image Slots

This file lists **every image position** the design is built around. Each slot
shows where it appears, the recommended size/ratio, and where you set it.

When you're ready, you'll generate these with AI (Phase 2 prompts) or use real
product photos, then upload them in the admin panel. Until an image is set, the
site shows an on-brand **labelled placeholder** in exactly that spot — so the
layout never looks broken.

> Style direction for all imagery: soft, dreamy, natural daylight; pastel palette
> (blush pink, sage green, powder blue); delicate handmade floral/wire jewelry;
> linen, petals, pearls and vintage props; lots of negative space. Matches the
> pink-watercolor logo.

---

## 1. Homepage hero banner  ★ most important
- **Where:** top of the homepage (full width).
- **Set in:** Admin → **Banners** → first active banner → image.
- **Size:** **3000 × 1300 px** (≈ 16:7 landscape). Keep the left third calmer —
  headline + button overlay there.

## 2. Promo banners (×2)
- **Where:** two tiles below "Shop by collection" on the homepage.
- **Set in:** Admin → Banners → 2nd and 3rd active banners.
- **Size:** **1600 × 900 px** (16:9).

## 3. Collection covers (×4+)
- **Where:** "Shop by collection" grid (home) + collections page + each
  collection's header strip.
- **Set in:** Admin → Collections → each collection → cover image.
- **Size:** **1200 × 1600 px** (3:4 portrait). Header strip crops to a wide band,
  so keep the subject centred.

## 4. Product photos (×1–6 per product)
- **Where:** product cards (grid) + product detail gallery.
- **Set in:** Admin → Products → each product → Images (first = main photo).
- **Size:** **1200 × 1200 px** (1:1 square). Use a consistent background so the
  grid looks tidy. Add 3–5 angles per product for the gallery + thumbnails.

## 5. Brand story photo
- **Where:** "Our story" section on the homepage + the About page.
- **Set in:** currently a placeholder in code
  (`app/(store)/page.tsx` and `app/(store)/about/page.tsx`). Swap to a banner or
  hard-coded image when ready.
- **Size:** **1600 × 1200 px** (4:3). A "hands at work / studio" lifestyle shot.

## 6. Lifestyle / Instagram strip (×4)
- **Where:** "Wear it & tag us" row near the bottom of the homepage.
- **Set in:** placeholders in `app/(store)/page.tsx` (the 4 squares).
- **Size:** **1080 × 1080 px** (1:1). Real on-model / flat-lay lifestyle shots.

---

## Logo
- Lives at `public/logo.jpg` (the supplied pink-watercolor wordmark).
- Used in the header, footer and admin login. To swap it, replace that file
  (a transparent **PNG** is ideal so it blends on any background).

---

### Phase 2 (later)
Once you share real product photos, you'll get **ready-to-paste AI image prompts**
for slots 1, 2, 3, 5 and 6 above — tuned to the actual products and to conversion
(clear focal point, space for text, on-brand palette). Slot 4 (product photos)
should be real photos of the actual pieces.
