# DESIGN.md — Unified Editorial Design System (`iqbaldf.`)

## 1. Aesthetic Philosophy (MadeByShape Editorial Standard)
Satu sistem desain monokromatik-editorial yang seragam dari Hero hingga Footer tanpa warna campuran antar seksi:
1. **Pure Neutral Surfaces:** Putih bersih (`#FFFFFF`) dan abu-abu studio netral (`#F3F3F3`) di Light Mode; hitam pekat netral (`#0E0E0E`) dan charcoal (`#1A1A1A`) di Dark Mode.
2. **Single Signature Accent (`#D0FB6B`):** Electric Lime menjadi satu-satunya warna aksen di Light Mode maupun Dark Mode, selalu berpasangan dengan teks/ikon `#0E0E0E`.
3. **Editorial Light-Weight Typography (`DM Sans`):** Headline utama, judul kartu, dan daftar keahlian menggunakan bobot ringan `400` (`font-normal`) dengan tracking rapat (`-0.03em`) sehingga terasa lapang dan modern—hanya brand monogram `iqbaldf.` dan wordmark footer yang memakai `font-bold`.
4. **Hover-Reveal Concave Geometry:** Kartu proyek tampil dengan 4 sudut membulat bersih saat diam, lalu memunculkan *concave tag notch* di pojok kanan atas dan kursor melingkar `#D0FB6B` (`78px`) saat di-hover.

---

## 2. Unified Color Palette (Zero Mixed Colors)
```css
:root {
  /* Light Mode */
  --bg-canvas: #FFFFFF;
  --bg-surface: #F3F3F3;
  --bg-surface-hover: #EAEAEA;
  --ink-primary: #0E0E0E;
  --ink-secondary: #6B6B6B;
  --border-subtle: rgba(14, 14, 14, 0.08);
  --nav-glass: rgba(255, 255, 255, 0.75);

  /* Single Signature Accent */
  --accent: #D0FB6B;
  --accent-ink: #0E0E0E;
}

.dark {
  /* Dark Mode */
  --bg-canvas: #0E0E0E;
  --bg-surface: #1A1A1A;
  --bg-surface-hover: #242424;
  --ink-primary: #FFFFFF;
  --ink-secondary: #9E9E9E;
  --border-subtle: rgba(255, 255, 255, 0.10);
  --nav-glass: rgba(20, 20, 20, 0.80);

  /* Single Signature Accent */
  --accent: #D0FB6B;
  --accent-ink: #0E0E0E;
}
```

---

## 3. Typography Rules (`DM Sans`)
- **Primary Typeface:** `DM Sans` (`weights: 400, 500, 600, 700`) via `next/font/google`.
- **Brand Wordmark (`iqbaldf.`):** `font-bold` (`700`), `tracking-[-0.04em]`.
- **Headlines & Titles (Hero H1, Section Headings, Project Titles, Capabilities Rows):** `font-normal` (`400`), `tracking-[-0.03em]`, `leading-[1.08]`–`leading-[1.2]`.
- **UI, Nav Links & Metadata:** `font-normal` (`400`) / `font-medium` (`500`) dalam `DM Sans`, dengan `tabular-nums` pada angka metrik.
- **No Green Hover on Project Titles:** Judul proyek selalu tetap `#0E0E0E` (Light) / `#FFFFFF` (Dark) saat di-hover.

---

## 4. Signature Interactions
- **Hover-Reveal Concave Tag Notch (Project Cards):** Tersembunyi pada state idle (`md+`), meluncur masuk halus dari pojok kanan atas (`translate-y-[-105%] → translate-y-0`) saat di-hover dengan 2 `<InvertedCorner size={22} />` dan pill abu-abu netral tanpa border (`#F3F3F3` / `#222222`).
- **Electric Lime Custom Cursor:** Lingkaran `78×78px` (`#D0FB6B`) dengan `ArrowUpRight` (`strokeWidth={1.5}`, `#0E0E0E`) khusus desktop fine-pointer.
- **Liquid-Bridged CTA (`GooeyPillButton`):** Pill `#D0FB6B` + jembatan SVG cekung tajam + lingkaran panah dengan *diagonal slot-swap* pada hover.
