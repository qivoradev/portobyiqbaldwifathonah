import type { Language } from "@/components/providers/LanguageProvider";

export type { Language };

export type CapabilityPreviewVariant =
  | "sql-cleaning"
  | "bi-dashboard"
  | "exploratory-eda"
  | "excel-modeling";

export type ToolIconKey = "mysql" | "dbeaver" | "excel" | "looker";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  badge?: string;
}

export interface ToolItem {
  name: string;
  category: string;
  icon: ToolIconKey;
}

export interface ProjectKpi {
  label: string;
  value: string;
  delta: string;
}

export interface ProjectFindingItem {
  label: string;
  detail: string;
}

export interface ProjectRecommendationItem {
  index: string;
  title: string;
  detail: string;
}

export interface ProjectWorkflowSummary {
  items: {
    label: string;
    detail: string;
  }[];
  githubCtaLabel: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  year: string;
  category: string;
  tags: string[];
  thumbnail: string;
  liveDashboardUrl?: string;
  githubUrl: string;
  impactMetric: string;
  datasetMeta: {
    volume: string;
    timeframe: string;
    role: string;
    tools: string[];
  };
  kpis: ProjectKpi[];
  overview: string;
  keyInsights: ProjectFindingItem[];
  recommendations?: ProjectRecommendationItem[];
  workflowSummary: ProjectWorkflowSummary;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  metricNote: string;
  previewVariant: CapabilityPreviewVariant;
}

export interface AboutArcCard {
  id: string;
  type: "image" | "core-stack";
  label: string;
  caption: string;
  image?: string;
  href?: string;
}

export interface EducationItem {
  title: string;
  badge: string;
  institution: string;
  period: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  date: string;
  title: string;
  validity: string;
  image: string;
  verifyUrl?: string;
  verifyLabel?: string;
  credentialCode?: string;
  registrationNumber?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "kaggle" | "email";
}

export interface UiLabels {
  navMenuTitle: string;
  navOpenToWork: string;
  toolsStripLabel: string;
  toolsStripMeta: string;
  aboutArcEyebrow: string;
  aboutArcViewLink: string;
  aboutCoreStackSub: [string, string, string];
  educationHeading: string;
  certificationsHeading: string;
  viewCertificate: string;
  downloadFile: string;
  officialVerification: string;
  codePrefix: string;
  regPrefix: string;
  footerOpenTag: string;
  footerNavHeading: string;
  footerExploreHeading: string;
  footerContactHeading: string;
  copyEmail: string;
  copiedEmail: string;
  copiedToastPrefix: string;
  backToTopMobile: string;
  caseStudyBack: string;
  caseStudyVolume: string;
  caseStudyTimeframe: string;
  caseStudyRole: string;
  caseStudyTools: string;
  caseStudyZoomHint: string;
  caseStudyLiveDashboard: string;
  caseStudyViewGithub: string;
  caseStudyOverviewTitle: string;
  caseStudyKeyFindings: string;
  caseStudyRecommendations: string;
  caseStudyActionable: string;
  caseStudyWorkflowEyebrow: string;
  caseStudyNextEyebrow: string;
  caseStudyNextCta: string;
  notFoundTitle: string;
  notFoundDesc: string;
  notFoundCta: string;
}

export interface PortfolioConfig {
  brand: {
    monogram: string;
    fullName: string;
    handle: string;
    role: string;
    wordmark: string;
    cvUrl: string;
    cvLabel: string;
  };
  navigation: NavItem[];
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    stats: { value: string; label: string }[];
    availabilityLabel: string;
    availabilityAriaLabel: string;
  };
  intro: {
    eyebrow: string;
    statement: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  tools: ToolItem[];
  projectsSection: {
    eyebrow: string;
    headline: string;
    description: string;
  };
  projects: ProjectCaseStudy[];
  capabilitiesSection: {
    eyebrow: string;
    headline: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  capabilities: CapabilityItem[];
  about: {
    eyebrow: string;
    headline: string;
    arcCtaLabel: string;
    bioBeforeTools: string;
    bioAfterTools: string;
    bioAndWord: string;
    arcCards: AboutArcCard[];
    quickMetrics: { value: string; label: string }[];
    education: EducationItem;
    certifications: CertificationItem[];
  };
  footer: {
    backToTopLabel: string;
    headline: string;
    ctaLabel: string;
    availabilityNote: string;
    email: string;
    location: string;
    relocationNote: string;
    navigationLinks: { label: string; href: string; isNew?: boolean }[];
    exploreLinks: { label: string; href: string; isNew?: boolean }[];
    socials: SocialLink[];
    copyright: string;
  };
  ui: UiLabels;
}

const sharedBrandBase = {
  monogram: "iqbaldf.",
  fullName: "Iqbal Dwi Fathonah",
  handle: "iqbaldf",
  wordmark: "DATA BY IQBALDF.",
  cvUrl: "/CV-Iqbal-Dwi-Fathonah-Data-Analyst.txt",
};

const sharedSocials: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com", icon: "github" },
  { label: "Email", href: "mailto:iqbalfathonah10@gmail.com", icon: "email" },
];

export const portfolioByLang: Record<Language, PortfolioConfig> = {
  id: {
    brand: {
      ...sharedBrandBase,
      role: "Fresh Graduate Data Analyst",
      cvLabel: "Unduh CV",
    },
    navigation: [
      { id: "beranda", label: "Beranda", href: "/#beranda" },
      { id: "project", label: "Project", href: "/#project", badge: "03" },
      { id: "tentang", label: "Tentang", href: "/#tentang" },
      { id: "kontak", label: "Kontak", href: "/#kontak" },
    ],
    hero: {
      headlineLine1: "Mengolah data mentah menjadi keputusan bisnis yang jelas.",
      headlineLine2: "",
      subheadline:
        "Berfokus pada SQL, Microsoft Excel, dan Google Looker Studio.",
      primaryCta: { label: "Lihat Proyek", href: "/#project" },
      secondaryCta: { label: "Hubungi Saya", href: "/#kontak" },
      stats: [
        { value: "259K+", label: "Data dianalisis" },
        { value: "$817K+", label: "Omzet dianalisis" },
        { value: "03", label: "Studi kasus penuh" },
      ],
      availabilityLabel: "Tersedia untuk kerja",
      availabilityAriaLabel: "Hubungi Iqbal Dwi Fathonah",
    },
    intro: {
      eyebrow: "Siapa Saya",
      statement:
        "Lulusan baru yang berfokus pada pembersihan data, pemodelan spreadsheet terstruktur, dan visualisasi dasbor interaktif—membangun analisis yang rapi, akurat, dan berdampak nyata.",
      primaryCta: { label: "Profil Lengkap", href: "/#tentang" },
      secondaryCta: { label: "Hubungi Saya", href: "/#kontak" },
    },
    tools: [
      { name: "SQL (MySQL)", category: "Query & Data Cleaning", icon: "mysql" },
      { name: "Microsoft Excel", category: "PivotTable & Data Modeling", icon: "excel" },
      { name: "Google Looker Studio", category: "Interactive BI Dashboard", icon: "looker" },
      { name: "DBeaver", category: "Database Client & Audit", icon: "dbeaver" },
      { name: "Excel PivotChart", category: "Operational Reporting", icon: "excel" },
      { name: "SQL Staging & CTE", category: "Schema Validation", icon: "mysql" },
    ],
    projectsSection: {
      eyebrow: "Karya Pilihan",
      headline: "Studi kasus berbasis data nyata.",
      description:
        "Tiga proyek analitik end-to-end yang menggabungkan data cleaning SQL, pemodelan Microsoft Excel, dan visualisasi interaktif Google Looker Studio untuk menjawab persoalan bisnis nyata.",
    },
    projects: [
      {
        slug: "global-layoffs-analysis-2020-2026",
        index: "01",
        title: "Global Layoffs Analysis (2020–2026)",
        shortTitle: "Global Layoffs Analysis",
        year: "2026",
        category: "SQL & Business Intelligence",
        tags: ["SQL", "Looker Studio"],
        thumbnail: "/images/layoffs-dashboard.jpg",
        liveDashboardUrl:
          "https://datastudio.google.com/reporting/9951d45c-28b4-42a9-81f2-cefb0c635cb8",
        githubUrl:
          "https://github.com/qivoradev/global-layoffs-analysis-2020-2026",
        impactMetric:
          "Proyek analisis data end-to-end—mencakup data cleaning SQL, exploratory data analysis (EDA), hingga dashboard interaktif Google Looker Studio—untuk memetakan tren dan dampak PHK global sepanjang 2020–2026.",
        datasetMeta: {
          volume: "947.449 karyawan (2.631 perusahaan)",
          timeframe: "2020 – 2026",
          role: "Data Analyst (SQL, EDA & BI)",
          tools: [
            "MySQL (DBeaver)",
            "Excel / Google Sheets",
            "Google Looker Studio",
          ],
        },
        kpis: [
          {
            label: "Total Karyawan PHK",
            value: "947.449",
            delta: "Akumulasi karyawan terdampak periode 2020–2026",
          },
          {
            label: "Perusahaan Terdampak",
            value: "2.631",
            delta: "Jumlah perusahaan unik yang tercatat melakukan PHK",
          },
          {
            label: "Rata-rata % PHK",
            value: "39,86%",
            delta: "Rata-rata proporsi pengurangan karyawan per peristiwa PHK",
          },
          {
            label: "Negara Terdampak",
            value: "62",
            delta: "Cakupan negara yang terdampak secara global",
          },
        ],
        overview:
          "Sepanjang 2020–2026, pasar tenaga kerja global mengalami tekanan beruntun mulai dari pandemi COVID-19, koreksi pasca-overhiring, hingga restrukturisasi efisiensi lintas sektor. Proyek ini membersihkan catatan PHK mentah di SQL menjadi dataset terstruktur (Clean_Layoffs_Data) dan menyajikannya dalam dashboard interaktif Looker Studio untuk memetakan gelombang puncak, sektor, negara, serta korporasi paling terdampak.",
        keyInsights: [
          {
            label: "Tiga Fase Gelombang PHK",
            detail:
              "Setelah lonjakan awal pandemi (~25 ribu/bulan di 2020), PHK memuncak tajam pada awal 2023 di kisaran ~90–100 ribu karyawan/bulan sebelum berlanjut periodik di level 10–35 ribu/bulan sepanjang 2024–2026.",
          },
          {
            label: "Dominasi Sektor Industri",
            detail:
              "Di luar kategori umum (Other ~117 ribu), hampir separuh PHK global terkonsentrasi di empat sektor teratas: Retail (~110 ribu), Hardware (~107 ribu), Consumer (~103 ribu), disusul Transportation (~71 ribu) & Finance (~70 ribu).",
          },
          {
            label: "Konsentrasi di Amerika Serikat",
            detail:
              "Amerika Serikat mendominasi dengan 670.039 karyawan terdampak (70,7% dari total global), terpaut jauh di atas India (~70 ribu), Jerman (~32 ribu), dan Inggris (~25 ribu).",
          },
          {
            label: "Korporasi Publik (Post-IPO)",
            detail:
              "Sepuluh perusahaan teratas—seluruhnya berstatus Post-IPO, dipimpin Amazon (59.810) dan Intel (43.167)—menyumbang 29,9% (283.490 karyawan) dari seluruh PHK global.",
          },
        ],
        workflowSummary: {
          githubCtaLabel: "Lihat Detail di GitHub",
          items: [
            {
              label: "SQL (MySQL / DBeaver):",
              detail:
                "Deduplikasi via ROW_NUMBER(), standardisasi teks & tanggal, serta penanganan nilai NULL.",
            },
            {
              label: "Validasi (Excel / Sheets):",
              detail:
                "Verifikasi konsistensi tipe metrik & kelengkapan dataset bersih (Clean_Layoffs_Data).",
            },
            {
              label: "Visualisasi (Looker Studio):",
              detail:
                "Dashboard interaktif 4 KPI, filter dinamis, tren bulanan, dan peringkat Top 10.",
            },
          ],
        },
      },
      {
        slug: "pizza-sales-performance-dashboard",
        index: "02",
        title: "Pizza Sales Performance & Operational Analytics Dashboard",
        shortTitle: "Pizza Sales Performance",
        year: "2026",
        category: "Business Intelligence",
        tags: ["Excel", "Looker Studio"],
        thumbnail: "/images/pizza-dashboard.png",
        liveDashboardUrl:
          "https://datastudio.google.com/reporting/81574dad-5d2d-4a15-aafb-eefb54548a3e",
        githubUrl:
          "https://github.com/qivoradev/pizza-sales-performance-dashboard",
        impactMetric:
          "Evaluasi penjualan tahunan ($817.860,05 dari 21.350 transaksi), pola jam sibuk operasional, distribusi kategori menu, dan Top 5 SKU dalam dashboard BI interaktif.",
        datasetMeta: {
          volume: "21.350 pesanan (49.574 pizza)",
          timeframe: "1 Tahun Operasional Penuh",
          role: "Business Intelligence & Data Analyst",
          tools: ["Microsoft Excel", "Google Looker Studio"],
        },
        kpis: [
          {
            label: "Total Revenue",
            value: "$817.860,05",
            delta: "Penjualan kotor tahunan",
          },
          {
            label: "Total Pizzas Sold",
            value: "49.574",
            delta: "Loyang pizza terjual",
          },
          {
            label: "Total Orders",
            value: "21.350",
            delta: "Pesanan unik terproses",
          },
          {
            label: "Average Order Value",
            value: "$38,31",
            delta: "~2,3 loyang/pesanan",
          },
        ],
        overview:
          "Pengelolaan operasional restoran pizza membutuhkan visibilitas jelas terhadap pola jam sibuk, menu penggerak omzet, dan potensi peningkatan rata-rata transaksi (AOV). Proyek ini mengolah 21.350 transaksi tahunan ($817.860,05) menggunakan Excel dan menyajikan dashboard interaktif di Looker Studio untuk mendukung penjadwalan staf, promo jam sepi, dan perencanaan stok.",
        keyInsights: [
          {
            label: "Pola Jam Sibuk & Jam Sepi",
            detail:
              "Pesanan memuncak saat Lunch Rush (12.00–13.00, ~2.500 pesanan/jam) dan Dinner Rush (17.00–18.00), lalu turun signifikan saat Afternoon Dip (14.00–16.00, ~1.400 pesanan/jam).",
          },
          {
            label: "Distribusi Kategori Seimbang",
            detail:
              "Kontribusi penjualan terbagi sangat merata di seluruh kategori menu: Classic (26,9%), Supreme (25,5%), Chicken (24,0%), dan Veggie (23,7%).",
          },
          {
            label: "Dominasi Menu Ayam di Top SKU",
            detail:
              "Tiga menu ayam memimpin omzet tertinggi—Thai Chicken ($43.434,25), Barbecue Chicken ($42.768,00), dan California Chicken ($41.409,50)—disusul Classic Deluxe & Spicy Italian.",
          },
        ],
        recommendations: [
          {
            index: "01",
            title: "Staggered Shift Jam Sibuk",
            detail:
              "Terapkan penjadwalan staf bertahap pada pukul 11.30–13.30 dan 16.30–18.30 untuk merespons lonjakan pesanan.",
          },
          {
            index: "02",
            title: "Promo Paket Jam Sepi",
            detail:
              "Hadirkan paket hemat personal atau slice & minuman pada pukul 14.00–16.00 untuk mendongkrak utilisasi dapur.",
          },
          {
            index: "03",
            title: "Safety Stock Bahan Utama",
            detail:
              "Amankan stok penyangga fillet ayam serta saus Thai & BBQ guna mencegah kehabisan bahan pada menu terlaris.",
          },
        ],
        workflowSummary: {
          githubCtaLabel: "Lihat Detail di GitHub",
          items: [
            {
              label: "Data Cleaning (Excel):",
              detail:
                "Validasi 21.350 pesanan & 49.574 loyang pizza, ekstraksi jam transaksi, serta perhitungan AOV ($38,31).",
            },
            {
              label: "Analisis Operasional (Excel):",
              detail:
                "Pemetaan pola pesanan per jam, kontribusi 4 kategori menu, dan peringkat Top 5 SKU.",
            },
            {
              label: "Visualisasi (Looker Studio):",
              detail:
                "Dashboard BI interaktif dengan filter kategori & tanggal untuk pemantauan performa cepat.",
            },
          ],
        },
      },
      {
        slug: "nyc-traffic-safety-analysis",
        index: "03",
        title: "NYC Traffic Safety Analysis",
        shortTitle: "NYC Traffic Safety Analysis",
        year: "2026",
        category: "Public Data Analytics",
        tags: ["Excel"],
        thumbnail: "/images/nyc-dashboard.png",
        githubUrl:
          "https://github.com/qivoradev/nyc-traffic-collision-analysis",
        impactMetric:
          "Analisis 238.421 catatan kecelakaan lalu lintas NYC (2021–2023) untuk memetakan wilayah rawan, jam puncak, dan akar penyebab utama berbasis kerangka PAR.",
        datasetMeta: {
          volume: "238.421 catatan kecelakaan",
          timeframe: "2021 – 2023 (NYC Collisions)",
          role: "Data Analyst (Excel Modeling)",
          tools: ["Microsoft Excel", "PivotTable & PivotChart", "Data Modeling"],
        },
        kpis: [
          {
            label: "Total Kecelakaan",
            value: "238.421",
            delta: "Catatan insiden terverifikasi",
          },
          {
            label: "Korban Luka",
            value: "116.227",
            delta: "Pengemudi, pejalan, pesepeda",
          },
          {
            label: "Korban Meninggal",
            value: "268",
            delta: "Total fatalitas kota",
          },
          {
            label: "Rasio Cedera",
            value: "48,7%",
            delta: "487 cedera per 1.000 kecelakaan",
          },
        ],
        overview:
          "Tingginya angka kecelakaan lalu lintas di New York City (238.421 insiden pada 2021–2023 dengan rasio cedera 48,7%) membutuhkan pemetaan berbasis data agar intervensi keselamatan tepat sasaran. Proyek ini membersihkan dan memodelkan catatan insiden di Microsoft Excel untuk mengidentifikasi wilayah rawan, waktu puncak, dan akar penyebab utama.",
        keyInsights: [
          {
            label: "Faktor Manusia Dominan",
            detail:
              "1 dari 4 kecelakaan (58.308 kasus / ±25%) dipicu kelalaian atau distraksi pengemudi, diikuti Failure to Yield dan Following Too Closely—jauh melampaui kerusakan teknis kendaraan.",
          },
          {
            label: "Konsentrasi Wilayah (59%)",
            detail:
              "Lebih dari separuh insiden terkonsentrasi hanya di dua borough, yakni Brooklyn (76.416 kasus / 32%) dan Queens (63.751 kasus).",
          },
          {
            label: "Puncak Musiman & Jam Sore",
            detail:
              "Insiden memuncak secara musiman di bulan Maret (25.099 kasus) dengan puncak harian stabil pada sore hari pukul 16.00–17.00 saat arus komuter pulang kerja.",
          },
        ],
        recommendations: [
          {
            index: "01",
            title: "Penegakan Anti-Distraksi",
            detail:
              "Prioritaskan kampanye keselamatan perilaku berkendara serta penegakan tilang elektronik di koridor lalu lintas padat.",
          },
          {
            index: "02",
            title: "Fokus Brooklyn & Queens",
            detail:
              "Perkuat rambu peringatan, pos pantau, dan patroli aktif di persimpangan rawan kedua borough penyumbang 59% kasus.",
          },
          {
            index: "03",
            title: "Rekayasa Jam Sibuk Sore",
            detail:
              "Siagakan unit patroli aktif dan optimalkan rekayasa lalu lintas pada rentang pukul 14.00–18.00 saat kelelahan komuter meningkat.",
          },
        ],
        workflowSummary: {
          githubCtaLabel: "Lihat Detail di GitHub",
          items: [
            {
              label: "Data Cleaning (Excel):",
              detail:
                "Pembersihan nilai kosong, standarisasi nama borough, dan ekstraksi variabel jam, bulan, serta rasio keparahan.",
            },
            {
              label: "Data Modeling (Excel):",
              detail:
                "Agregasi 238.421 catatan menggunakan PivotTable, PivotChart, dan relasi model data untuk 4 sudut pandang analisis.",
            },
            {
              label: "Dashboard & Storytelling:",
              detail:
                "Ringkasan visual spasial-temporal (Di Mana, Kapan Musiman, Kapan Jam, Kenapa) dengan kerangka rekomendasi terukur.",
            },
          ],
        },
      },
    ],
    capabilitiesSection: {
      eyebrow: "Keahlian Inti",
      headline: "Bagaimana saya membantu tim membaca pola di balik angka",
      description:
        "Alur kerja analitik terfokus dengan tiga instrumen utama: SQL untuk pembersihan & kueri basis data, Microsoft Excel untuk pemodelan, serta Looker Studio untuk pelaporan BI.",
      ctaLabel: "Lihat Studi Kasus",
      ctaHref: "/#project",
    },
    capabilities: [
      {
        id: "sql",
        index: "01",
        title: "Data Cleaning & SQL",
        shortDesc:
          "Menulis kueri SQL (MySQL / DBeaver), CTE, deduplikasi, dan validasi nilai kosong untuk menyiapkan dataset analitik yang bersih.",
        deliverables: ["MySQL & DBeaver", "CTE & Window Functions", "Data Quality Audit"],
        metricNote: "Zero-bias staging pipeline",
        previewVariant: "sql-cleaning",
      },
      {
        id: "bi",
        index: "02",
        title: "BI & Dashboarding",
        shortDesc:
          "Merancang dasbor interaktif di Google Looker Studio & Excel untuk memvisualisasikan KPI pendapatan, jam sibuk, dan performa produk.",
        deliverables: ["Google Looker Studio", "Interactive Filters", "KPI Hierarchy"],
        metricNote: "$817.860,05 revenue visualized",
        previewVariant: "bi-dashboard",
      },
      {
        id: "eda",
        index: "03",
        title: "Exploratory Analysis",
        shortDesc:
          "Mengurai pola operasional dan insiden berskala ratusan ribu baris menggunakan kerangka PAR serta What–So What–Now What.",
        deliverables: ["PAR Framework", "Root-Cause Discovery", "Actionable Insights"],
        metricNote: "259.771+ total rows analyzed",
        previewVariant: "exploratory-eda",
      },
      {
        id: "excel",
        index: "04",
        title: "Excel Data Modeling",
        shortDesc:
          "Membangun analisis multidimensi menggunakan PivotTable, PivotChart, ekstraksi dimensi waktu, dan standarisasi ribuan entitas.",
        deliverables: ["Microsoft Excel", "PivotTable & PivotChart", "Data Modeling"],
        metricNote: "238.421 records modeled",
        previewVariant: "excel-modeling",
      },
    ],
    about: {
      eyebrow: "Tentang Saya",
      headline: "Mengolah data mentah menjadi insight bisnis yang rapi dan terukur.",
      arcCtaLabel: "Lihat Profil Lengkap",
      bioBeforeTools:
        "Halo, saya Iqbal Dwi Fathonah, fresh graduate S1 Teknologi Informasi Universitas Muhammadiyah Yogyakarta (2026) yang berdedikasi mengolah data mentah menjadi insight bisnis yang rapi dan terukur. Saya berfokus sebagai Data Analyst menggunakan",
      bioAndWord: "dan",
      bioAfterTools: "untuk mendukung keputusan operasional.",
      arcCards: [
        {
          id: "arc-pizza",
          type: "image",
          label: "01 • LOOKER STUDIO & EXCEL",
          caption: "$817.860,05 Revenue Audited",
          image: "/images/pizza-dashboard.png",
          href: "/projects/pizza-sales-performance-dashboard",
        },
        {
          id: "arc-stack",
          type: "core-stack",
          label: "Core Stack & Workflow",
          caption: "259.771+ baris data dianalisis",
        },
        {
          id: "arc-nyc",
          type: "image",
          label: "02 • EXCEL DATA MODELING",
          caption: "238.421 Records Analyzed",
          image: "/images/nyc-dashboard.png",
          href: "/projects/nyc-traffic-safety-analysis",
        },
      ],
      quickMetrics: [
        { value: "3 Tools Utama", label: "SQL • Excel • Looker Studio" },
        { value: "259.771+ Baris", label: "Total Dataset Dianalisis" },
        { value: "2 Sertifikasi Resmi", label: "Certiport AI • BNSP CWDev" },
      ],
      education: {
        title: "S1 Teknologi Informasi",
        badge: "Lulus 2026",
        institution: "Universitas Muhammadiyah Yogyakarta",
        period: "Sep 2022 – 2026",
      },
      certifications: [
        {
          id: "certiport-ai",
          issuer: "CERTIPORT (IT SPECIALIST)",
          date: "18 Jun 2026",
          title: "Artificial Intelligence",
          validity: "Berlaku hingga 2031",
          image: "/images/cert-ai.jpg",
          verifyUrl: "https://verify.certiport.com",
          verifyLabel: "verify.certiport.com",
          credentialCode: "hd9z-4wLu",
        },
        {
          id: "bnsp-cwdev",
          issuer: "BNSP (LSP INFORMATIKA)",
          date: "17 Mar 2026",
          title: "Certified Web Developer (CWDev)",
          validity: "Berlaku hingga 2029",
          image: "/images/cert-cwdev.png",
          registrationNumber: "TIK.317.00540 2026",
        },
      ],
    },
    footer: {
      backToTopLabel: "Kejauhan scroll-nya? Balik ke atas",
      headline: "Tertarik berdiskusi soal data?",
      ctaLabel: "Kirim Email",
      availabilityNote: "Tersedia untuk peran Data Analyst, BI Analyst, & Magang.",
      email: "iqbalfathonah10@gmail.com",
      location: "Yogyakarta, Indonesia",
      relocationNote: "Terbuka untuk Remote, Hybrid, maupun Relokasi.",
      navigationLinks: [
        { label: "Beranda", href: "/#beranda" },
        { label: "Tentang", href: "/#tentang" },
        { label: "Keahlian", href: "/#keahlian" },
        { label: "Kontak", href: "/#kontak" },
      ],
      exploreLinks: [
        { label: "Project", href: "/#project", isNew: true },
        {
          label: "Global Layoffs SQL & BI",
          href: "/projects/global-layoffs-analysis-2020-2026",
        },
        {
          label: "Pizza Sales BI",
          href: "/projects/pizza-sales-performance-dashboard",
        },
        {
          label: "NYC Traffic Safety",
          href: "/projects/nyc-traffic-safety-analysis",
        },
      ],
      socials: sharedSocials,
      copyright: "© 2026 Iqbal Dwi Fathonah. Hak cipta dilindungi.",
    },
    ui: {
      navMenuTitle: "• Navigasi",
      navOpenToWork: "Tersedia untuk kerja",
      toolsStripLabel: "• Ekosistem & Perangkat Analitik",
      toolsStripMeta: "03 CORE TOOLS • SQL, EXCEL & LOOKER STUDIO",
      aboutArcEyebrow: "Data Craft in Practice",
      aboutArcViewLink: "Lihat ↗",
      aboutCoreStackSub: [
        "MySQL & DBeaver Querying",
        "PivotTable & Data Modeling",
        "Interactive BI Reporting",
      ],
      educationHeading: "Pendidikan",
      certificationsHeading: "Sertifikasi Kompetensi",
      viewCertificate: "Lihat Sertifikat",
      downloadFile: "Unduh Berkas",
      officialVerification: "Verifikasi Resmi",
      codePrefix: "Kode",
      regPrefix: "No. Reg",
      footerOpenTag: "OPEN FOR OPPORTUNITIES",
      footerNavHeading: "Navigasi",
      footerExploreHeading: "Eksplorasi",
      footerContactHeading: "Kontak Langsung",
      copyEmail: "Salin Email",
      copiedEmail: "Tersalin",
      copiedToastPrefix: "Email disalin",
      backToTopMobile: "Ke atas",
      caseStudyBack: "Kembali ke Proyek",
      caseStudyVolume: "VOLUME DATA",
      caseStudyTimeframe: "PERIODE",
      caseStudyRole: "PERAN",
      caseStudyTools: "TOOLS",
      caseStudyZoomHint: "Perbesar Dashboard",
      caseStudyLiveDashboard: "Buka Dashboard",
      caseStudyViewGithub: "Lihat di GitHub",
      caseStudyOverviewTitle: "Ringkasan Proyek",
      caseStudyKeyFindings: "Temuan Utama",
      caseStudyRecommendations: "Rekomendasi Strategis",
      caseStudyActionable: "Strategi Siap Eksekusi",
      caseStudyWorkflowEyebrow: "ALUR KERJA & DETAIL TEKNIS",
      caseStudyNextEyebrow: "• Studi Kasus Lainnya",
      caseStudyNextCta: "Buka Studi Kasus",
      notFoundTitle: "Halaman atau studi kasus tidak ditemukan.",
      notFoundDesc:
        "Tautan yang Anda tuju mungkin telah berubah atau belum tersedia. Silakan kembali ke beranda untuk melihat daftar studi kasus terbaru.",
      notFoundCta: "Kembali ke Beranda",
    },
  },

  en: {
    brand: {
      ...sharedBrandBase,
      role: "Fresh Graduate Data Analyst",
      cvLabel: "Download CV",
    },
    navigation: [
      { id: "beranda", label: "Home", href: "/#beranda" },
      { id: "project", label: "Projects", href: "/#project", badge: "03" },
      { id: "tentang", label: "About", href: "/#tentang" },
      { id: "kontak", label: "Contact", href: "/#kontak" },
    ],
    hero: {
      headlineLine1: "Turning raw data into clear business decisions.",
      headlineLine2: "",
      subheadline:
        "Focused on SQL, Microsoft Excel, and Google Looker Studio.",
      primaryCta: { label: "View Projects", href: "/#project" },
      secondaryCta: { label: "Contact Me", href: "/#kontak" },
      stats: [
        { value: "259K+", label: "Records analyzed" },
        { value: "$817K+", label: "Revenue analyzed" },
        { value: "03", label: "Full case studies" },
      ],
      availabilityLabel: "Available for work",
      availabilityAriaLabel: "Contact Iqbal Dwi Fathonah",
    },
    intro: {
      eyebrow: "Who I Am",
      statement:
        "A fresh graduate focused on data cleaning, structured spreadsheet modeling, and interactive BI dashboards—delivering clean, accurate, and actionable business analysis.",
      primaryCta: { label: "Full Profile", href: "/#tentang" },
      secondaryCta: { label: "Contact Me", href: "/#kontak" },
    },
    tools: [
      { name: "SQL (MySQL)", category: "Query & Data Cleaning", icon: "mysql" },
      { name: "Microsoft Excel", category: "PivotTable & Data Modeling", icon: "excel" },
      { name: "Google Looker Studio", category: "Interactive BI Dashboard", icon: "looker" },
      { name: "DBeaver", category: "Database Client & Audit", icon: "dbeaver" },
      { name: "Excel PivotChart", category: "Operational Reporting", icon: "excel" },
      { name: "SQL Staging & CTE", category: "Schema Validation", icon: "mysql" },
    ],
    projectsSection: {
      eyebrow: "Selected Work",
      headline: "Real-world data case studies.",
      description:
        "Three end-to-end analytical projects combining SQL data cleaning, Microsoft Excel modeling, and interactive Google Looker Studio BI reporting to answer real business questions.",
    },
    projects: [
      {
        slug: "global-layoffs-analysis-2020-2026",
        index: "01",
        title: "Global Layoffs Analysis (2020–2026)",
        shortTitle: "Global Layoffs Analysis",
        year: "2026",
        category: "SQL & Business Intelligence",
        tags: ["SQL", "Looker Studio"],
        thumbnail: "/images/layoffs-dashboard.jpg",
        liveDashboardUrl:
          "https://datastudio.google.com/reporting/9951d45c-28b4-42a9-81f2-cefb0c635cb8",
        githubUrl:
          "https://github.com/qivoradev/global-layoffs-analysis-2020-2026",
        impactMetric:
          "End-to-end data analytics project—covering SQL data cleaning, exploratory data analysis (EDA), and an interactive Google Looker Studio dashboard—mapping global layoff trends and workforce impact across 2020–2026.",
        datasetMeta: {
          volume: "947,449 employees (2,631 companies)",
          timeframe: "2020 – 2026",
          role: "Data Analyst (SQL, EDA & BI)",
          tools: [
            "MySQL (DBeaver)",
            "Excel / Google Sheets",
            "Google Looker Studio",
          ],
        },
        kpis: [
          {
            label: "Total Laid Off",
            value: "947,449",
            delta: "Cumulative affected employees across 2020–2026",
          },
          {
            label: "Companies Affected",
            value: "2,631",
            delta: "Unique companies recorded with workforce reductions",
          },
          {
            label: "Avg. Layoff %",
            value: "39.86%",
            delta: "Average workforce reduction proportion per layoff event",
          },
          {
            label: "Countries Affected",
            value: "62",
            delta: "Global geographic footprint of recorded layoffs",
          },
        ],
        overview:
          "Between 2020 and 2026, the global labor market faced successive disruptions—from the COVID-19 pandemic shock and post-overhiring corrections to cross-sector efficiency restructuring. This project cleans raw layoff records in SQL into a structured dataset (Clean_Layoffs_Data) and presents them in an interactive Looker Studio dashboard to map peak waves, sectors, countries, and the most affected corporations.",
        keyInsights: [
          {
            label: "Three Layoff Waves",
            detail:
              "Following the initial pandemic surge (~25k/month in 2020), layoffs peaked sharply in early 2023 at ~90k–100k employees/month before continuing periodically at 10k–35k/month through 2024–2026.",
          },
          {
            label: "Top Industry Concentration",
            detail:
              "Beyond general categories (Other ~117k), nearly half of global layoffs were concentrated in four leading sectors: Retail (~110k), Hardware (~107k), Consumer (~103k), followed by Transportation (~71k) and Finance (~70k).",
          },
          {
            label: "United States Concentration",
            detail:
              "The United States dominated with 670,039 affected employees (70.7% of the global total), far ahead of India (~70k), Germany (~32k), and the United Kingdom (~25k).",
          },
          {
            label: "Public Corporations (Post-IPO)",
            detail:
              "The top 10 companies—all at the Post-IPO stage, led by Amazon (59,810) and Intel (43,167)—accounted for 29.9% (283,490 employees) of all global layoffs.",
          },
        ],
        workflowSummary: {
          githubCtaLabel: "View Details on GitHub",
          items: [
            {
              label: "SQL (MySQL / DBeaver):",
              detail:
                "Deduplication via ROW_NUMBER(), text & date standardization, and NULL value handling.",
            },
            {
              label: "Validation (Excel / Sheets):",
              detail:
                "Metric type consistency and schema completeness verification on Clean_Layoffs_Data.",
            },
            {
              label: "Visualization (Looker Studio):",
              detail:
                "Interactive 4-KPI dashboard with dynamic filters, monthly trends, and Top 10 rankings.",
            },
          ],
        },
      },
      {
        slug: "pizza-sales-performance-dashboard",
        index: "02",
        title: "Pizza Sales Performance & Operational Analytics Dashboard",
        shortTitle: "Pizza Sales Performance",
        year: "2026",
        category: "Business Intelligence",
        tags: ["Excel", "Looker Studio"],
        thumbnail: "/images/pizza-dashboard.png",
        liveDashboardUrl:
          "https://datastudio.google.com/reporting/81574dad-5d2d-4a15-aafb-eefb54548a3e",
        githubUrl:
          "https://github.com/qivoradev/pizza-sales-performance-dashboard",
        impactMetric:
          "Annual sales evaluation ($817,860.05 across 21,350 orders), operational peak-hour patterns, menu category balance, and Top 5 SKUs in an interactive BI dashboard.",
        datasetMeta: {
          volume: "21,350 orders (49,574 pizzas)",
          timeframe: "1 Full Operational Year",
          role: "Business Intelligence & Data Analyst",
          tools: ["Microsoft Excel", "Google Looker Studio"],
        },
        kpis: [
          {
            label: "Total Revenue",
            value: "$817,860.05",
            delta: "Annual gross sales",
          },
          {
            label: "Total Pizzas Sold",
            value: "49,574",
            delta: "Total pizzas delivered",
          },
          {
            label: "Total Orders",
            value: "21,350",
            delta: "Unique orders processed",
          },
          {
            label: "Average Order Value",
            value: "$38.31",
            delta: "~2.3 pizzas/order",
          },
        ],
        overview:
          "Managing pizza restaurant operations requires clear visibility into peak-hour demand, revenue-driving menu items, and average order value (AOV) growth potential. This project models 21,350 annual transactions ($817,860.05) in Excel and delivers an interactive Looker Studio dashboard to guide staff scheduling, off-peak promotions, and inventory planning.",
        keyInsights: [
          {
            label: "Peak & Off-Peak Hours",
            detail:
              "Orders peak during Lunch Rush (12:00–13:00, ~2,500 orders/hr) and Dinner Rush (17:00–18:00), dropping significantly during the Afternoon Dip (14:00–16:00, ~1,400 orders/hr).",
          },
          {
            label: "Balanced Category Mix",
            detail:
              "Sales contribution is evenly distributed across all four menu categories: Classic (26.9%), Supreme (25.5%), Chicken (24.0%), and Veggie (23.7%).",
          },
          {
            label: "Chicken SKUs Lead Revenue",
            detail:
              "Three chicken pizzas top annual revenue—Thai Chicken ($43,434.25), Barbecue Chicken ($42,768.00), and California Chicken ($41,409.50)—followed by Classic Deluxe and Spicy Italian.",
          },
        ],
        recommendations: [
          {
            index: "01",
            title: "Peak-Hour Staggered Shifts",
            detail:
              "Deploy staggered staff schedules during 11:30–13:30 and 16:30–18:30 to absorb peak order surges smoothly.",
          },
          {
            index: "02",
            title: "Off-Peak Value Bundles",
            detail:
              "Introduce personal value combos or slice-and-drink promos from 14:00–16:00 to lift afternoon kitchen utilization.",
          },
          {
            index: "03",
            title: "Core Ingredient Safety Stock",
            detail:
              "Maintain safety stock buffers for chicken fillet, Thai sauce, and BBQ sauce to prevent stockouts on top-grossing SKUs.",
          },
        ],
        workflowSummary: {
          githubCtaLabel: "View Details on GitHub",
          items: [
            {
              label: "Data Cleaning (Excel):",
              detail:
                "Validated 21,350 orders & 49,574 pizzas sold, extracted order hours, and calculated AOV ($38.31).",
            },
            {
              label: "Operational Analysis (Excel):",
              detail:
                "Mapped hourly demand curves, 4 menu category shares, and Top 5 revenue-generating SKUs.",
            },
            {
              label: "Visualization (Looker Studio):",
              detail:
                "Interactive BI dashboard with category and date filters for rapid performance monitoring.",
            },
          ],
        },
      },
      {
        slug: "nyc-traffic-safety-analysis",
        index: "03",
        title: "NYC Traffic Safety Analysis",
        shortTitle: "NYC Traffic Safety Analysis",
        year: "2026",
        category: "Public Data Analytics",
        tags: ["Excel"],
        thumbnail: "/images/nyc-dashboard.png",
        githubUrl:
          "https://github.com/qivoradev/nyc-traffic-collision-analysis",
        impactMetric:
          "Analysis of 238,421 NYC motor vehicle collision records (2021–2023) mapping high-risk boroughs, peak hours, and primary root causes using the PAR framework.",
        datasetMeta: {
          volume: "238,421 collision records",
          timeframe: "2021 – 2023 (NYC Collisions)",
          role: "Data Analyst (Excel Modeling)",
          tools: ["Microsoft Excel", "PivotTable & PivotChart", "Data Modeling"],
        },
        kpis: [
          {
            label: "Total Collisions",
            value: "238,421",
            delta: "Verified incident records",
          },
          {
            label: "Total Injured",
            value: "116,227",
            delta: "Motorists, pedestrians, cyclists",
          },
          {
            label: "Total Fatalities",
            value: "268",
            delta: "Citywide recorded deaths",
          },
          {
            label: "Injury Rate",
            value: "48.7%",
            delta: "487 injuries per 1,000 crashes",
          },
        ],
        overview:
          "High motor vehicle collision volume in New York City (238,421 incidents across 2021–2023 with a 48.7% injury rate) requires data-driven mapping to target safety interventions effectively. This project cleans and models incident records in Microsoft Excel to identify high-risk boroughs, peak hours, and primary root causes.",
        keyInsights: [
          {
            label: "Dominant Human Factor",
            detail:
              "1 in 4 collisions (58,308 cases / ~25%) is caused by driver inattention or distraction, followed by Failure to Yield and Following Too Closely—far exceeding mechanical failures.",
          },
          {
            label: "Geographic Concentration (59%)",
            detail:
              "More than half of all incidents are concentrated in just two boroughs: Brooklyn (76,416 cases / 32%) and Queens (63,751 cases).",
          },
          {
            label: "Seasonal & Afternoon Peak",
            detail:
              "Incidents peak seasonally in March (25,099 cases) with a consistent daily surge between 16:00–17:00 during evening commuter traffic.",
          },
        ],
        recommendations: [
          {
            index: "01",
            title: "Anti-Distraction Enforcement",
            detail:
              "Prioritize driver awareness campaigns and automated traffic enforcement across high-density corridors.",
          },
          {
            index: "02",
            title: "Focus on Brooklyn & Queens",
            detail:
              "Reinforce warning signage, monitoring posts, and active patrols at high-risk intersections across both boroughs accounting for 59% of crashes.",
          },
          {
            index: "03",
            title: "Afternoon Rush Engineering",
            detail:
              "Deploy active patrol units and optimize traffic engineering controls between 14:00 and 18:00 when commuter fatigue peaks.",
          },
        ],
        workflowSummary: {
          githubCtaLabel: "View Details on GitHub",
          items: [
            {
              label: "Data Cleaning (Excel):",
              detail:
                "Missing value treatment, borough standardization, and extraction of hour, month, and severity ratio variables.",
            },
            {
              label: "Data Modeling (Excel):",
              detail:
                "Aggregated 238,421 records using PivotTables, PivotCharts, and data model relationships across 4 analytical views.",
            },
            {
              label: "Dashboard & Storytelling:",
              detail:
                "Spatio-temporal visual summary (Where, Seasonal When, Hourly When, Why) paired with measurable safety recommendations.",
            },
          ],
        },
      },
    ],
    capabilitiesSection: {
      eyebrow: "Core Capabilities",
      headline: "How I help teams read the patterns behind the numbers",
      description:
        "A focused analytical workflow powered by three core instruments: SQL for database cleaning & querying, Microsoft Excel for modeling, and Looker Studio for BI reporting.",
      ctaLabel: "View Case Studies",
      ctaHref: "/#project",
    },
    capabilities: [
      {
        id: "sql",
        index: "01",
        title: "Data Cleaning & SQL",
        shortDesc:
          "Writing SQL queries (MySQL / DBeaver), CTEs, deduplication, and null validation to prepare reliable analytics-ready datasets.",
        deliverables: ["MySQL & DBeaver", "CTE & Window Functions", "Data Quality Audit"],
        metricNote: "Zero-bias staging pipeline",
        previewVariant: "sql-cleaning",
      },
      {
        id: "bi",
        index: "02",
        title: "BI & Dashboarding",
        shortDesc:
          "Designing interactive Google Looker Studio & Excel dashboards that communicate revenue KPIs, peak hours, and product performance clearly.",
        deliverables: ["Google Looker Studio", "Interactive Filters", "KPI Hierarchy"],
        metricNote: "$817,860.05 revenue visualized",
        previewVariant: "bi-dashboard",
      },
      {
        id: "eda",
        index: "03",
        title: "Exploratory Analysis",
        shortDesc:
          "Uncovering operational patterns across hundreds of thousands of records using PAR and What–So What–Now What frameworks.",
        deliverables: ["PAR Framework", "Root-Cause Discovery", "Actionable Insights"],
        metricNote: "259,771+ total rows analyzed",
        previewVariant: "exploratory-eda",
      },
      {
        id: "excel",
        index: "04",
        title: "Excel Data Modeling",
        shortDesc:
          "Building multi-dimensional models with PivotTables, PivotCharts, time-series extraction, and entity standardization.",
        deliverables: ["Microsoft Excel", "PivotTable & PivotChart", "Data Modeling"],
        metricNote: "238,421 records modeled",
        previewVariant: "excel-modeling",
      },
    ],
    about: {
      eyebrow: "About Me",
      headline: "Turning raw data into clean, measurable business insights.",
      arcCtaLabel: "View Full Profile",
      bioBeforeTools:
        "Hi, I am Iqbal Dwi Fathonah, a fresh graduate in Information Technology from Universitas Muhammadiyah Yogyakarta (2026) dedicated to transforming raw data into clean, measurable business insights. I focus on Data Analytics using",
      bioAndWord: "and",
      bioAfterTools: "to support operational decision-making.",
      arcCards: [
        {
          id: "arc-pizza",
          type: "image",
          label: "01 • LOOKER STUDIO & EXCEL",
          caption: "$817,860.05 Revenue Audited",
          image: "/images/pizza-dashboard.png",
          href: "/projects/pizza-sales-performance-dashboard",
        },
        {
          id: "arc-stack",
          type: "core-stack",
          label: "Core Stack & Workflow",
          caption: "259,771+ records analyzed",
        },
        {
          id: "arc-nyc",
          type: "image",
          label: "02 • EXCEL DATA MODELING",
          caption: "238,421 Records Analyzed",
          image: "/images/nyc-dashboard.png",
          href: "/projects/nyc-traffic-safety-analysis",
        },
      ],
      quickMetrics: [
        { value: "3 Core Tools", label: "SQL • Excel • Looker Studio" },
        { value: "259,771+ Rows", label: "Total Records Analyzed" },
        { value: "2 Official Certs", label: "Certiport AI • BNSP CWDev" },
      ],
      education: {
        title: "B.Sc. in Information Technology",
        badge: "Graduated 2026",
        institution: "Universitas Muhammadiyah Yogyakarta",
        period: "Sep 2022 – 2026",
      },
      certifications: [
        {
          id: "certiport-ai",
          issuer: "CERTIPORT (IT SPECIALIST)",
          date: "18 Jun 2026",
          title: "Artificial Intelligence",
          validity: "Valid until 2031",
          image: "/images/cert-ai.jpg",
          verifyUrl: "https://verify.certiport.com",
          verifyLabel: "verify.certiport.com",
          credentialCode: "hd9z-4wLu",
        },
        {
          id: "bnsp-cwdev",
          issuer: "BNSP (LSP INFORMATIKA)",
          date: "17 Mar 2026",
          title: "Certified Web Developer (CWDev)",
          validity: "Valid until 2029",
          image: "/images/cert-cwdev.png",
          registrationNumber: "TIK.317.00540 2026",
        },
      ],
    },
    footer: {
      backToTopLabel: "Scrolled too far? Back to top",
      headline: "Interested in talking data?",
      ctaLabel: "Send Email",
      availabilityNote:
        "Available for Data Analyst, BI Analyst, & Internship roles.",
      email: "iqbalfathonah10@gmail.com",
      location: "Yogyakarta, Indonesia",
      relocationNote: "Open to Remote, Hybrid, or Relocation.",
      navigationLinks: [
        { label: "Home", href: "/#beranda" },
        { label: "About", href: "/#tentang" },
        { label: "Capabilities", href: "/#keahlian" },
        { label: "Contact", href: "/#kontak" },
      ],
      exploreLinks: [
        { label: "Projects", href: "/#project", isNew: true },
        {
          label: "Global Layoffs SQL & BI",
          href: "/projects/global-layoffs-analysis-2020-2026",
        },
        {
          label: "Pizza Sales BI",
          href: "/projects/pizza-sales-performance-dashboard",
        },
        {
          label: "NYC Traffic Safety",
          href: "/projects/nyc-traffic-safety-analysis",
        },
      ],
      socials: sharedSocials,
      copyright: "© 2026 Iqbal Dwi Fathonah. All rights reserved.",
    },
    ui: {
      navMenuTitle: "• Navigation",
      navOpenToWork: "Available for work",
      toolsStripLabel: "• Analytical Ecosystem & Stack",
      toolsStripMeta: "03 CORE TOOLS • SQL, EXCEL & LOOKER STUDIO",
      aboutArcEyebrow: "Data Craft in Practice",
      aboutArcViewLink: "View ↗",
      aboutCoreStackSub: [
        "MySQL & DBeaver Querying",
        "PivotTable & Data Modeling",
        "Interactive BI Reporting",
      ],
      educationHeading: "Education",
      certificationsHeading: "Professional Certifications",
      viewCertificate: "View Certificate",
      downloadFile: "Download File",
      officialVerification: "Official Verification",
      codePrefix: "Code",
      regPrefix: "Reg. No.",
      footerOpenTag: "OPEN FOR OPPORTUNITIES",
      footerNavHeading: "Navigation",
      footerExploreHeading: "Explore",
      footerContactHeading: "Direct Contact",
      copyEmail: "Copy Email",
      copiedEmail: "Copied",
      copiedToastPrefix: "Email copied",
      backToTopMobile: "Top",
      caseStudyBack: "Back to Projects",
      caseStudyVolume: "DATA VOLUME",
      caseStudyTimeframe: "TIMEFRAME",
      caseStudyRole: "ROLE",
      caseStudyTools: "TOOLS",
      caseStudyZoomHint: "Enlarge Dashboard",
      caseStudyLiveDashboard: "Open Dashboard",
      caseStudyViewGithub: "View on GitHub",
      caseStudyOverviewTitle: "Project Overview",
      caseStudyKeyFindings: "Key Insights",
      caseStudyRecommendations: "Strategic Recommendations",
      caseStudyActionable: "Actionable Strategy",
      caseStudyWorkflowEyebrow: "WORKFLOW & TECHNICAL DETAILS",
      caseStudyNextEyebrow: "• Other Case Study",
      caseStudyNextCta: "Open Case Study",
      notFoundTitle: "Page or case study not found.",
      notFoundDesc:
        "The link you followed may have moved or is no longer available. Return home to explore the latest case studies.",
      notFoundCta: "Back to Home",
    },
  },
};

export const portfolioData: PortfolioConfig = portfolioByLang.id;

export function getPortfolioData(lang: Language): PortfolioConfig {
  return portfolioByLang[lang] ?? portfolioByLang.id;
}

export function getProjectBySlug(
  slug: string,
  lang: Language = "id"
): ProjectCaseStudy | undefined {
  return getPortfolioData(lang).projects.find(
    (project) => project.slug === slug
  );
}

export function getNextProject(
  currentSlug: string,
  lang: Language = "id"
): ProjectCaseStudy {
  const list = getPortfolioData(lang).projects;
  const idx = list.findIndex((p) => p.slug === currentSlug);
  const nextIdx = idx === -1 ? 0 : (idx + 1) % list.length;
  return list[nextIdx];
}
