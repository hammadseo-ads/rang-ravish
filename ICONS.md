# Rang Ravish — Brand Icons (ChatGPT prompts)

Generate these as a **matching set** so they look consistent. After generating,
save each as a **square transparent PNG (512×512)** in `public/icons/` using the
exact file names below. The site shows a soft rose placeholder until the file exists.

### Currently in use (already added ✓)
| File (`public/icons/…`) | Used in |
|---|---|
| `handmade.png` ✓ | Feature bar + product trust ("Handmade to order") |
| `bloom.png` ✓ | Feature bar + product trust ("Made with love") |
| `gift.png` ✓ | Feature bar + product trust ("Gift-ready packaging") |
| `exchange.png` ✓ | Feature bar + product trust ("Easy exchange") |
| `packaging.png` ✓ | spare (filled gift box, not wired) |

### Optional — add these to also iconify COD & shipping
COD and shipping are currently shown as **text** (announcement bar, hero line,
product delivery note). To turn them into icon features, generate these two and
they'll be ready to wire in:
| File (`public/icons/…`) | Used for |
|---|---|
| `cod.png` | "Cash on Delivery" |
| `shipping.png` | "Nationwide shipping" |

---

## STYLE BLOCK — paste at the top of every icon prompt
```
A single flat vector-style ICON for a premium handmade floral-jewelry brand
called Rang Ravish. Consistent icon-set style across all icons:
- Soft rounded "line + fill" style: smooth rose outline with a gentle blush fill.
- Brand palette ONLY: rose outline #D6749A, soft fill #FBE8F1 / #F8D3E4,
  small accents in deeper rose #E88BAE; no other colors.
- Delicate, feminine, elegant; rounded corners; even medium stroke weight.
- Optional tiny cherry-blossom flower accent to tie the set together.
- Centered in a square frame with comfortable padding around it.
- TRANSPARENT background (PNG), 512×512, no text, no words, no shadow,
  no photorealism, no 3D, flat minimal style. Single centered icon only.
```

## Per-icon prompts (append to the style block)

**handmade.png**
```
Icon: a gentle open hand cradling a tiny blossom flower above the palm —
representing handmade, made-with-love. Minimal and warm.
```

**cod.png**
```
Icon: a small banknote/cash with a coin and a soft checkmark, or a hand holding
a coin — representing Cash on Delivery payment. Clean and friendly.
```

**shipping.png**
```
Icon: a cute delivery parcel box tied with a thin ribbon, with a tiny blossom
on top (or a simple delivery van) — representing nationwide shipping.
```

**gift.png**
```
Icon: an elegant gift box with a soft bow ribbon and a tiny flower tucked under
the bow — representing gift-ready packaging.
```

**exchange.png**
```
Icon: two soft rounded arrows forming a circular exchange/return loop with a tiny
blossom accent — representing easy exchange / hassle-free returns.
```

---

### Tips
- Generate all five in one session so the style stays consistent (you can say
  "make another in the exact same style" for each).
- Ask for a **transparent background** explicitly; if ChatGPT returns a white
  background, ask it to "remove the background / make it transparent PNG".
- Keep them simple — they render small (32–44px), so fine detail is lost.
