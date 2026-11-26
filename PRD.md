# PRD.md — Personal Portfolio Website (Fresh Graduate Data Analyst)

## 1. Product Overview
Website portofolio personal untuk **Fresh Graduate Data Analyst** (`Iqbal Dwi Fathonah` / `iqbaldf.`) yang memadukan estetika *editorial studio* kelas Awwwards ala MadeByShape (layout asimetris, *stepped staircase cutout*, *concave cutout mask*, tipografi presisi, *Fanned Arc Showcase*, dan kontras Light/Dark Mode penuh) dengan struktur penyajian studi kasus data yang mudah dipindai HR/Hiring Manager dalam waktu kurang dari 30 detik.

- **Target Audiens:** Recruiter, HR Tech, Data Analytics Manager, dan User Interviewer.
- **Tujuan Utama:** Memvalidasi kompetensi teknis (*SQL, Excel, BI Dashboard, Python/EDA*), mempermudah akses studi kasus proyek, dan mendorong konversi (*Unduh CV*, *LinkedIn*, *Email*).
- **Mode Konten Awal:** Menggunakan **100% Dummy Data realistis khusus Data Analyst** untuk persona `Iqbal Dwi Fathonah` (`iqbaldf.`) yang seluruhnya dipusatkan pada satu file konfigurasi (`src/data/portfolio.ts`) agar nantinya mudah diganti dengan data asli tanpa mengubah kode komponen.

---

## 2. Tech Stack & Architecture
- **Framework:** Next.js 15+ (App Router) + TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v4 (dengan `@custom-variant dark` + adaptif Light & Dark Mode CSS tokens)
- **Theme System:** `ThemeProvider` (`localStorage` persistence + anti-flash script pada `<head>`, zero hydration mismatch)
- **Animation & Smooth Scroll:** `motion/react` (`useScroll`, `useTransform`, spring micro-interactions) + `lenis` (`lerp: 0.08`)
- **Icons:** `lucide-react` + SVG autentik untuk ikon data tools & concave bridges
- **Fonts (`next/font/google`):** `Plus Jakarta Sans` (Display & UI) + `IBM Plex Mono` (Data, Tags, Metrics)

### Arsitektur Data Terpusat
Seluruh konten profil, daftar proyek, studi kasus, kapabilitas analitik, sertifikasi, dan tautan kontak disimpan dalam satu sumber kebenaran (*single source of truth*) di `src/data/portfolio.ts` dengan kontrak TypeScript yang ketat (`PortfolioConfig`, `ProjectCaseStudy`, `CapabilityItem`, `CredentialItem`).

---

## 3. Site Structure & Routing

### A. Navigasi Utama (Floating Glassmorphic Pill Navbar)
- **Brand Monogram (Kiri):** `iqbaldf.` (huruf kecil, bold `22px–24px`, tight tracking `-0.04em`, titik di akhir).
- **Nav Links (Tengah):** `Beranda` | `Project` (dengan pill badge aksen `04` di pojok kanan atas `-top-2.5 -right-4`) | `Tentang` | `Kontak` (`gap-7 md:gap-9 text-[15px]`). Link aktif ditandai garis bawah tipis (`underline underline-offset-[6px] decoration-1`).
- **Action (Kanan):**
  - **Dark Mode Toggle Button (`w-9 h-9`):** Ikon Bulan Sabit (Light Mode) / Matahari (Dark Mode) dengan animasi rotasi & scale halus.
  - **Liquid-Bridged CTA (`GooeyPillButton`):** Pill teks `Unduh CV` (`h-[44px] px-5`) tersambung secara organik ke lingkaran panah `↗` (`44×44px`) melalui **SVG concave neck/bridge** tajam (tanpa blur filter pada teks).
- **Behavior:**
  - Di posisi atas (*top*), menyatu bersih dengan header.
  - Saat di-scroll (`> 80px`), bertransisi mulus menjadi *floating glassmorphic pill* lega (`h-[68px] md:h-[74px]`, `max-w-[960px]`, `px-6 md:px-8`, `rounded-full`).
  - Di mobile (`< 768px`), berubah menjadi menu *drawer* yang responsif lengkap dengan toggle Dark Mode.

### B. Urutan Section di Halaman Utama (`/`)

1. **Beranda / Hero Section (`#beranda`)**
   - **Stepped Staircase Cutout (Desktop):** Potongan bertingkat organik di sisi kanan area teks Hero menggunakan `<InvertedCorner />` berbasis `currentColor` sehingga visual Bento di belakangnya tampak memeluk teks secara dinamis di Light Mode maupun Dark Mode.
   - **Eyebrow:** `• Halo, saya Iqbal Dwi Fathonah` (dengan indikator dot hijau aktif).
   - **Headline Display (H1):** *"Mengubah data mentah menjadi keputusan bisnis yang terukur."*
   - **Primary CTA:** `GooeyPillButton` `Lihat Proyek ↗` + Secondary link `Tentang Saya ↗`.
   - **Visual Container (Rich Layered Bento Showcase):** Komposisi berlapis anti-flat berisi kartu *emerald-tinted analytics*, kartu *warm editorial chart*, kartu *SQL pipeline snippet* dengan syntax highlighting, dan *floating glass card* dengan animasi micro-float lembut.
   - **Floating Availability Pill (Kanan Bawah Hero):** Pill melayang bergaya widget profil dengan avatar bulat + status pulse hijau + 2 baris teks `Tersedia untuk Data Analyst` / `Yogyakarta • Open to Remote`.

2. **Editorial Intro & Tools Marquee**
   - **Layout:** 2 kolom asimetris (30% kiri label `• Siapa Saya`, 70% kanan paragraf editorial besar dengan *first-line text-indent*).
   - **Dummy Copy:** *"Lulusan baru yang berfokus pada pembersihan data, eksplorasi statistik, dan visualisasi dasbor interaktif—membangun analisis yang rapi, akurat, dan berdampak nyata."*
   - **CTA:** `GooeyPillButton` `Profil Lengkap →` + link `Hubungi Saya ↗`.
   - **Tools Marquee Strip:** Baris berjalan horizontal (*infinite smooth marquee*) dengan *edge-fade* menampilkan ekosistem tools monokrom adaptif Light/Dark: `MySQL`, `Microsoft Excel`, `Looker Studio`, `Python`, `Power BI`, `DBeaver`, `Tableau`, `PostgreSQL`.

3. **Selected Projects (`#project`)**
   - **Layout:** **Staggered 2-Column Masonry Grid** (kolom kanan memiliki *top offset* dan diawali header seksi `• Karya Pilihan` / *"Studi kasus berbasis data nyata."*).
   - **Struktur Setiap Kartu Proyek:**
     - Frame visual rasio `4:3` dengan `rounded-[28px]` dan hover scale lembut (`scale-[1.03] duration-700`).
     - **Top-Right Concave Cutout Notch** menyatu otomatis dengan kanvas Light/Dark Mode untuk menampung 2–3 *tag pills* (`SQL`, `Excel`, `Dashboard`).
     - Meta di bawah visual (`2026 • E-Commerce Analytics` dengan font mono) + Judul proyek tegas + 1 baris metrik dampak (*impact metric*).
     - Custom hover cursor melingkar aksen Mint dengan panah `↗` (hanya di desktop pointer).
   - **4 Proyek Dummy Wajib:**
     1. *Retail Sales & Customer Retention Dashboard* (`SQL`, `Looker Studio`) — Analisis 50.000+ transaksi & identifikasi peluang retensi 18%.
     2. *Global Tech Layoffs Data Cleaning & EDA* (`MySQL`, `DBeaver`) — Standardisasi & pembersihan 12.000+ baris data duplikat/null.
     3. *Urban Traffic Collision Risk Analysis* (`Excel`, `Power Query`) — Analisis 200.000+ catatan insiden untuk pemetaan jam rawan.
     4. *SaaS Subscription Churn Prediction Report* (`Python`, `Tableau`) — Segmentasi kohort pelanggan & pemicu utama churn bulanan.

4. **Analytical Capabilities — Dark Contrast Section (`#keahlian`)**
   - **Surface:** Latar penuh kontras tinggi (`#0A0A0B` pada Light Mode; permukaan elevasi `#141417` + garis pemisah `border-white/10` pada Dark Mode agar ritme visual tetap tegas).
   - **Header Atas:** Kiri `• Keahlian Inti`, Tengah headline putih besar dengan *first-line indent* (*"Bagaimana saya membantu tim membaca pola di balik angka"*), Kanan deskripsi singkat + `GooeyPillButton` aksen Mint.
   - **Interactive List (4 Baris Tipografi Raksasa):**
     1. `Data Cleaning & SQL`
     2. `BI & Dashboarding`
     3. `Exploratory Analysis`
     4. `Excel Automation`
   - **Interaksi:** Baris non-aktif redup (`text-white/25`). Saat di-hover, teks menyala putih terang (`#FFFFFF`), bergeser halus ke kanan, dan memunculkan **thumbnail preview kartu membulat** di sebelah kiri teks beserta deskripsi 1 baris. Di mobile, dapat diketuk (*tap accordion*) tanpa merusak layout.

5. **Tentang & Kredensial (`#tentang`) — Adaptasi `/about/` MadeByShape**
   - **Pembuka — Fanned Arc Showcase Strip:** 5 kartu visual editorial `4:3` (`rounded-[24px]`) tersusun horizontal membentuk busur melengkung (`-8deg` hingga `+8deg`) dengan *subtle scroll parallax* (`useScroll` + `useTransform`): (1) Mini Dashboard Revenue Looker, (2) Clean SQL Query Window, (3) Cohort Heatmap Matrix Emerald, (4) Pivot & KPI Executive Card, (5) Editorial Portrait/Workspace Card.
   - **Tengah:** `GooeyPillButton` (`Lihat Profil Lengkap ↘`).
   - **Layout Editorial 2 Kolom:**
     - **Kiri:** Label `• Tentang Saya` + headline besar + quick metrics (`3+ Tools Utama`, `4+ Studi Kasus`, `S1 Teknologi Informasi`).
     - **Kanan:** Narasi perkenalan dengan *highlight pill/underline* pada kata kunci `SQL`, `Excel`, dan `Looker Studio`, diikuti blok **Pendidikan** dan daftar **Sertifikasi / Pelatihan** bergaris tipis yang bersih.

6. **Kontak & Monumental Footer (`#kontak`)**
   - **Container:** Kontainer hitam membulat (`rounded-[32px]`, `#0A0A0B` di Light Mode dan `#141417` berbingkai tipis di Dark Mode) dengan **2 Concave Cutouts** adaptif `var(--bg-canvas)`:
     - **Cutout Kiri Atas (Vertikal):** 4 tombol lingkaran hijau ikon sosial (`LinkedIn`, `GitHub`, `Kaggle`, `Email`).
     - **Cutout Kanan Atas (Horizontal):** Tombol kembali ke atas (`Kejauhan scroll-nya? Balik ke atas ↑`).
   - **Konten dalam Footer:**
     - **Kiri:** Headline *"Tertarik berdiskusi soal data?"* + `GooeyPillButton` `Kirim Email ↗` + status ketersediaan kerja.
     - **Tengah:** 2 kolom navigasi (`Navigasi` & `Eksplorasi` dengan badge `NEW` kecil di samping `Project`).
     - **Kanan:** Informasi kontak langsung (Email dummy `iqbaldf.data@gmail.com`, Lokasi Yogyakarta / Open to Relocation, dan tombol *Salin Email* 1-klik dengan toast konfirmasi).
   - **Bawah Footer:** **Monumental Oversized Typography** memenuhi lebar layar (`DATA BY IQBALDF.`).

### C. Halaman Detail Proyek (`/projects/[slug]`)
Dapat diakses saat kartu proyek diklik (dengan `generateStaticParams` dan metadata dinamis untuk setiap slug), sepenuhnya adaptif Light & Dark Mode.
- **Struktur Studi Kasus Data Analyst:**
  1. *Executive Summary & KPI Cards*
  2. *Business Problem*
  3. *Data Cleaning & SQL Snippet* (blok kode terformat dengan font mono & tombol copy)
  4. *Key Findings & Visual Insights* (komponen chart/visualisasi analitik presisi)
  5. *Business Recommendations*
  6. *Next Project Navigation* (menggunakan `GooeyPillButton`)

---

## 4. Non-Functional Requirements
- **Zero Layout Shift, Zero Hydration Mismatch & 60fps Animations:** Semua animasi scroll reveal menggunakan `viewport={{ once: true, amount: 0.2 }}`, curve `[0.22, 1, 0.36, 1]`, Lenis `lerp: 0.08`, dan properti GPU-accelerated (`transform`, `opacity`). Menghormati `prefers-reduced-motion`.
- **Full Theme Parity:** Perpindahan Light Mode ↔ Dark Mode berjalan instan tanpa flash, termasuk seluruh `<InvertedCorner />` cutouts dan *glassmorphic navbar*.
- **Mobile-First Resilience:** Pada layar `< 768px`, *stepped cutout* hero menyederhana proporsional, *Fanned Arc Strip* tampil rapi tanpa memicu `overflow-x`, *staggered grid* menjadi 1 kolom, *custom cursor* nonaktif total, dan `overflow-x` wajib `0`.
- **Data Separation:** Seluruh konten dummy terpusat di `src/data/portfolio.ts`.
