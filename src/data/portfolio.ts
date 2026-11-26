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
  detail: string;
}

export interface ProjectParFramework {
  problem: string;
  action: string;
  result: string;
}

export interface ProjectWhatSoWhatNowWhatItem {
  title: string;
  what: string;
  soWhat: string;
  nowWhat: string;
}

export interface ProjectOverviewQuestions {
  paragraph: string;
  questions: string[];
}

export interface ProjectDetailedInsight {
  title: string;
  bullets: string[];
}

export interface ProjectTopCompanyRow {
  rank: number;
  company: string;
  industry: string;
  stage: string;
  totalLaidOff: string;
}

export interface ProjectWorkflowStage {
  index: string;
  title: string;
  detail: string;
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
  impactMetric: string;
  datasetMeta: {
    volume: string;
    timeframe: string;
    role: string;
    tools: string[];
  };
  kpis: ProjectKpi[];
  /** Conditional Structure A (e.g. Pizza Sales) */
  businessContext?: string;
  keyFindings?: ProjectFindingItem[];
  recommendations?: ProjectRecommendationItem[];
  /** Conditional Structure B (e.g. NYC Traffic Safety) */
  parFramework?: ProjectParFramework;
  whatSoWhatNowWhat?: ProjectWhatSoWhatNowWhatItem[];
  /** Conditional Structure C (e.g. Global Layoffs Analysis 2020–2026) */
  overviewAndQuestions?: ProjectOverviewQuestions;
  detailedInsights?: ProjectDetailedInsight[];
  topCompaniesTable?: ProjectTopCompanyRow[];
  dashboardFeatures?: ProjectFindingItem[];
  workflowStages?: ProjectWorkflowStage[];
  repositoryStructure?: string;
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
  caseStudyBusinessContext: string;
  caseStudyKeyFindings: string;
  caseStudyRecommendations: string;
  caseStudyActionable: string;
  caseStudyParTitle: string;
  caseStudyParSub: string;
  caseStudyParLabels: {
    problemTitle: string;
    actionTitle: string;
    resultTitle: string;
  };
  caseStudyWswTitle: string;
  caseStudyWswSub: string;
  caseStudyWswTags: {
    what: string;
    soWhat: string;
    nowWhat: string;
  };
  caseStudyOverviewTitle: string;
  caseStudyQuestionsHeading: string;
  caseStudyTopCompaniesTitle: string;
  caseStudyTopCompaniesCols: {
    rank: string;
    company: string;
    industry: string;
    stage: string;
    totalLaidOff: string;
  };
  caseStudyDashboardFeaturesTitle: string;
  caseStudyWorkflowTitle: string;
  caseStudyRepoTitle: string;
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
        overviewAndQuestions: {
          paragraph:
            "Sepanjang 2020–2026, pasar tenaga kerja global mengalami tekanan beruntun mulai dari pandemi COVID-19, koreksi pasca-overhiring, hingga restrukturisasi efisiensi di berbagai sektor. Proyek ini mengolah catatan PHK mentah menjadi dataset terstruktur (Clean_Layoffs_Data) dan dashboard interaktif untuk menjawab empat pertanyaan utama:",
          questions: [
            "Kapan gelombang PHK global mencapai puncak dan bagaimana pola trennya dari tahun ke tahun?",
            "Sektor industri mana yang mengalami pemangkasan tenaga kerja terbesar?",
            "Negara mana yang mendominasi angka PHK secara global?",
            "Perusahaan dan tahap pendanaan (stage) apa yang menjadi penyumbang PHK terbanyak?",
          ],
        },
        detailedInsights: [
          {
            title: "Tiga Fase Gelombang PHK (2020–2026)",
            bullets: [
              "Guncangan Awal Pandemi (Awal 2020): Lonjakan awal di kisaran ~25 ribu karyawan per bulan seiring pembatasan aktivitas global, lalu melandai sepanjang 2021.",
              "Puncak Restrukturisasi Global (Akhir 2022 – Awal 2023): Aktivitas PHK melonjak tajam hingga mendekati ~90 ribu–100 ribu karyawan dalam satu bulan pada awal 2023 dipicu tekanan makroekonomi dan koreksi ekspansi besar-besaran.",
              "Gelombang Berulang Pascapuncak (2024–2026): Meski turun dari puncak 2023, gelombang PHK tetap muncul secara periodik di kisaran ~10 ribu–35 ribu karyawan per bulan.",
            ],
          },
          {
            title: "Dominasi Sektor Industri Teratas",
            bullets: [
              "Di luar kategori umum/terdiversifikasi (Other, ~117 ribu), pemangkasan tenaga kerja terbesar terkonsentrasi pada sektor Retail (~110 ribu), Hardware (~107 ribu), Consumer (~103 ribu), serta Transportation (~71 ribu) & Finance (~70 ribu). Empat sektor teratas mencakup hampir setengah total PHK global, disusul Food, Healthcare, Infrastructure, dan Travel.",
            ],
          },
          {
            title: "Konsentrasi Geografis di Amerika Serikat",
            bullets: [
              "Amerika Serikat mendominasi dengan 670.039 karyawan terdampak (70,7% dari total PHK global).",
              "Disusul dengan selisih sangat jauh oleh India (~70 ribu), Jerman (~32 ribu), Inggris (~25 ribu), Belanda (~22 ribu), Swedia (~21 ribu), Kanada (~17 ribu), Israel (~17 ribu), Brasil (~12 ribu), dan Australia (~9 ribu).",
            ],
          },
          {
            title: "Korporasi Publik (Post-IPO) sebagai Penggerak Utama",
            bullets: [
              "Sebanyak 283.490 karyawan—atau 29,9% dari seluruh PHK global—berasal hanya dari 10 perusahaan teratas. Seluruh perusahaan dalam Top 10 berada di tahap Post-IPO, menunjukkan efisiensi korporasi raksasa mendorong lonjakan angka kumulatif, sementara rata-rata 39,86% menggambarkan tingginya porsi pemangkasan pada perusahaan berskala lebih kecil.",
            ],
          },
        ],
        topCompaniesTable: [
          { rank: 1, company: "Amazon", industry: "Retail", stage: "Post-IPO", totalLaidOff: "59.810" },
          { rank: 2, company: "Intel", industry: "Hardware", stage: "Post-IPO", totalLaidOff: "43.167" },
          { rank: 3, company: "Meta", industry: "Consumer", stage: "Post-IPO", totalLaidOff: "35.700" },
          { rank: 4, company: "Microsoft", industry: "Other", stage: "Post-IPO", totalLaidOff: "35.355" },
          { rank: 5, company: "Dell", industry: "Hardware", stage: "Post-IPO", totalLaidOff: "23.650" },
          { rank: 6, company: "Oracle", industry: "Other", stage: "Post-IPO", totalLaidOff: "22.294" },
          { rank: 7, company: "Cisco", industry: "Infrastructure", stage: "Post-IPO", totalLaidOff: "18.521" },
          { rank: 8, company: "Salesforce", industry: "Sales", stage: "Post-IPO", totalLaidOff: "16.744" },
          { rank: 9, company: "Tesla", industry: "Transportation", stage: "Post-IPO", totalLaidOff: "14.500" },
          { rank: 10, company: "Google", industry: "Consumer", stage: "Post-IPO", totalLaidOff: "13.749" },
        ],
        dashboardFeatures: [
          {
            label: "Filter Interaktif",
            detail:
              "Kontrol dinamis untuk Rentang Tanggal, Industri (industry), dan Negara (country).",
          },
          {
            label: "Baris KPI (4 Scorecard)",
            detail:
              "Total karyawan PHK, jumlah perusahaan terdampak, rata-rata persentase PHK, dan cakupan negara.",
          },
          {
            label: "Tata Letak Visualisasi 2×2",
            detail:
              "(1) Diagram Deret Waktu Tren PHK Bulanan (2020–2026) berbasis agregasi Year Month; (2) Diagram Batang Horizontal Top 10 Industri Terdampak PHK lengkap label data; (3) Diagram Batang Horizontal Top 10 Negara dengan PHK Tertinggi; (4) Tabel Peringkat Top 10 Perusahaan Terdampak PHK beserta industri & tahap pendanaan.",
          },
        ],
        workflowStages: [
          {
            index: "01",
            title: "Data Cleaning (SQL – MySQL / DBeaver)",
            detail:
              "Menghapus duplikat dengan window function (ROW_NUMBER()), menstandarisasi teks (trimming spasi, penyeragaman nama industri & negara), konversi format tanggal ke tipe DATE, dan penanganan nilai kosong (NULL / blank) pada kolom metrik utama.",
          },
          {
            index: "02",
            title: "Validasi Dataset (Microsoft Excel / Google Sheets)",
            detail:
              "Memastikan konsistensi tipe kolom numerik (total_laid_off, percentage_laid_off) dan kelengkapan dataset bersih (Clean_Layoffs_Data) sebelum dihubungkan ke Looker Studio.",
          },
          {
            index: "03",
            title: "Visualisasi & Storytelling (Google Looker Studio)",
            detail:
              "Kanvas abu-abu muda (#F5F5F5), kartu putih (#FFFFFF) berbatas tipis, label angka langsung, serta penghapusan kategori gabungan Lainnya agar peringkat Top 10 terbaca akurat.",
          },
        ],
        repositoryStructure: `├── sql/
│   └── layoffs_cleaning_eda.sql       # Skrip SQL analisis & eksplorasi data
├── Clean_Layoffs_Data.csv             # Dataset bersih siap analisis
└── README.md                          # Dokumentasi proyek`,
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
        businessContext:
          "Menjawab kebutuhan visibilitas efisiensi operasional jam sibuk, menu penggerak omzet & keseimbangan kategori, serta optimasi AOV dan jam sepi.",
        keyFindings: [
          {
            label: "Pola Jam Sibuk",
            detail:
              "Lunch Rush mulai 11.00 dan memuncak 12.00–13.00 (~2.500 pesanan/jam); Afternoon Dip 14.00–16.00 (~1.400 pesanan/jam); Dinner Rush memuncak 17.00–18.00 hingga tutup pukul 23.00.",
          },
          {
            label: "Distribusi Kategori (seimbang)",
            detail:
              "Classic 26,9%, Supreme 25,5%, Chicken 24,0%, Veggie 23,7%.",
          },
          {
            label: "Top 5 SKU by Revenue",
            detail:
              "(1) The Thai Chicken Pizza $43.434,25, (2) The Barbecue Chicken Pizza $42.768,00, (3) The California Chicken Pizza $41.409,50, (4) The Classic Deluxe Pizza $38.180,50, (5) The Spicy Italian Pizza $34.831,25.",
          },
        ],
        recommendations: [
          {
            index: "01",
            detail:
              "Penjadwalan staf bertahap (Staggered Shift) di jam 11.30–13.30 dan 16.30–18.30 untuk merespons lonjakan pesanan.",
          },
          {
            index: "02",
            detail:
              "Promo paket hemat personal / slice & minuman di jam sepi 14.00–16.00 untuk mendongkrak utilisasi dapur.",
          },
          {
            index: "03",
            detail:
              "Pengamanan stok (safety stock) bahan baku fillet ayam serta saus Thai & BBQ demi mencegah risiko kekurangan stok.",
          },
        ],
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
        parFramework: {
          problem:
            "Tingginya kecelakaan di NYC membutuhkan pemetaan lokasi rawan, waktu puncak, dan penyebab utama agar alokasi patroli & intervensi keselamatan tepat sasaran.",
          action:
            "Pembersihan nilai kosong & standarisasi nama borough, ekstraksi jam/bulan & rasio keparahan di Excel (PivotTable, PivotChart, Data Modeling), lalu membangun 4 sudut pandang analisis (Di Mana, Kapan Musiman, Kapan Jam, Kenapa).",
          result:
            "Brooklyn (76.416 / 32%) & Queens (63.751) menyumbang ±59% insiden; puncak musiman di bulan Maret (25.099 kasus); puncak harian sore 16.00–17.00; akar masalah dominan Driver Inattention/Distraction (58.308 kasus / ±25%), disusul Failure to Yield Right-of-Way dan Following Too Closely.",
        },
        whatSoWhatNowWhat: [
          {
            title: "1. Faktor Manusia (Distraksi)",
            what: "1 dari 4 kecelakaan disebabkan oleh kelalaian atau distraksi pengemudi (58.308 kasus / ±25%).",
            soWhat:
              "Faktor perilaku pengemudi jauh lebih mematikan dan dominan dibandingkan faktor kerusakan teknis kendaraan.",
            nowWhat:
              "Prioritaskan kampanye edukasi anti-distraksi serta penegakan tilang elektronik di titik padat.",
          },
          {
            title: "2. Konsentrasi Wilayah (Brooklyn & Queens)",
            what: "±59% dari total insiden terkonsentrasi di 2 borough: Brooklyn (76.416) dan Queens (63.751).",
            soWhat:
              "Intervensi keselamatan kota yang terfokus pada kedua wilayah ini menyelesaikan lebih dari separuh masalah.",
            nowWhat:
              "Perkuat rambu peringatan, pos pantau, dan patroli aktif di persimpangan rawan kedua area.",
          },
          {
            title: "3. Waktu Sibuk Sore (14.00–18.00)",
            what: "Lonjakan stabil sore hari yang memuncak pada jam 16.00–17.00 akibat arus komuter pulang kerja.",
            soWhat:
              "Kombinasi volume kendaraan tinggi dan akumulasi kelelahan pengendara meningkatkan risiko tabrakan.",
            nowWhat:
              "Perketat rekayasa lalu lintas dan siagakan unit patroli aktif pada jam 14.00–18.00.",
          },
        ],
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
      caseStudyLiveDashboard: "Buka Live Dashboard",
      caseStudyBusinessContext: "Latar Belakang Bisnis",
      caseStudyKeyFindings: "Temuan Utama",
      caseStudyRecommendations: "Rekomendasi Strategis",
      caseStudyActionable: "Strategi Siap Eksekusi",
      caseStudyParTitle: "Kerangka PAR (Problem – Action – Result)",
      caseStudyParSub:
        "Pendekatan terstruktur untuk memetakan persoalan keselamatan publik dari data mentah hingga kesimpulan utama.",
      caseStudyParLabels: {
        problemTitle: "Permasalahan Utama",
        actionTitle: "Tindakan & Pemodelan Data",
        resultTitle: "Hasil & Temuan Kuantitatif",
      },
      caseStudyWswTitle: "Kerangka What – So What – Now What",
      caseStudyWswSub:
        "Menerjemahkan fakta statistik menjadi implikasi risiko dan rekomendasi intervensi lapangan.",
      caseStudyWswTags: {
        what: "What (Fakta)",
        soWhat: "So What (Makna)",
        nowWhat: "Now What (Aksi)",
      },
      caseStudyOverviewTitle: "Ringkasan Proyek & Pertanyaan Utama",
      caseStudyQuestionsHeading: "Empat Pertanyaan Utama Analisis",
      caseStudyTopCompaniesTitle: "Top 10 Perusahaan Terdampak PHK",
      caseStudyTopCompaniesCols: {
        rank: "#",
        company: "Perusahaan",
        industry: "Industri",
        stage: "Tahap (Stage)",
        totalLaidOff: "Total Karyawan PHK",
      },
      caseStudyDashboardFeaturesTitle: "Fitur Dashboard (Looker Studio)",
      caseStudyWorkflowTitle: "Alur Kerja & Metodologi",
      caseStudyRepoTitle: "Struktur Repositori",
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
        overviewAndQuestions: {
          paragraph:
            "Between 2020 and 2026, the global labor market experienced successive waves of disruption—from the COVID-19 pandemic shock and post-overhiring corrections to efficiency-driven corporate restructuring across industries. This project transforms raw layoff records into a structured analytical dataset (Clean_Layoffs_Data) and an interactive BI dashboard to answer four core questions:",
          questions: [
            "When did global layoff waves peak, and how did the trend evolve year over year?",
            "Which industry sectors experienced the largest workforce reductions?",
            "Which countries accounted for the highest volume of layoffs globally?",
            "Which companies and funding stages contributed the most to cumulative layoffs?",
          ],
        },
        detailedInsights: [
          {
            title: "Three Waves of Global Layoffs (2020–2026)",
            bullets: [
              "Early Pandemic Shock (Early 2020): An initial surge of ~25k affected employees per month as global lockdowns hit, followed by a calm recovery period throughout 2021.",
              "Global Restructuring Peak (Late 2022 – Early 2023): Layoff activity spiked dramatically to nearly ~90k–100k employees in a single month in early 2023, driven by macroeconomic tightening and post-expansion corrections.",
              "Post-Peak Recurring Waves (2024–2026): While down from the 2023 peak, periodic layoff waves persisted in the ~10k–35k employees/month range.",
            ],
          },
          {
            title: "Dominance of Top Industry Sectors",
            bullets: [
              "Beyond diversified/general categories (Other, ~117k), the largest workforce cuts were concentrated in Retail (~110k), Hardware (~107k), Consumer (~103k), as well as Transportation (~71k) and Finance (~70k). The top four sectors account for nearly half of all global layoffs, followed by Food, Healthcare, Infrastructure, and Travel.",
            ],
          },
          {
            title: "Geographic Concentration in the United States",
            bullets: [
              "The United States dominated with 670,039 affected employees (70.7% of total global layoffs).",
              "Followed at a wide distance by India (~70k), Germany (~32k), the United Kingdom (~25k), the Netherlands (~22k), Sweden (~21k), Canada (~17k), Israel (~17k), Brazil (~12k), and Australia (~9k).",
            ],
          },
          {
            title: "Public Corporations (Post-IPO) as Primary Drivers",
            bullets: [
              "A total of 283,490 affected employees—or 29.9% of all global layoffs—came from just the top 10 companies. Every company in the Top 10 is at the Post-IPO stage, demonstrating that enterprise efficiency drives cumulative headcount totals, while the 39.86% average layoff rate highlights severe proportional cuts among smaller firms.",
            ],
          },
        ],
        topCompaniesTable: [
          { rank: 1, company: "Amazon", industry: "Retail", stage: "Post-IPO", totalLaidOff: "59,810" },
          { rank: 2, company: "Intel", industry: "Hardware", stage: "Post-IPO", totalLaidOff: "43,167" },
          { rank: 3, company: "Meta", industry: "Consumer", stage: "Post-IPO", totalLaidOff: "35,700" },
          { rank: 4, company: "Microsoft", industry: "Other", stage: "Post-IPO", totalLaidOff: "35,355" },
          { rank: 5, company: "Dell", industry: "Hardware", stage: "Post-IPO", totalLaidOff: "23,650" },
          { rank: 6, company: "Oracle", industry: "Other", stage: "Post-IPO", totalLaidOff: "22,294" },
          { rank: 7, company: "Cisco", industry: "Infrastructure", stage: "Post-IPO", totalLaidOff: "18,521" },
          { rank: 8, company: "Salesforce", industry: "Sales", stage: "Post-IPO", totalLaidOff: "16,744" },
          { rank: 9, company: "Tesla", industry: "Transportation", stage: "Post-IPO", totalLaidOff: "14,500" },
          { rank: 10, company: "Google", industry: "Consumer", stage: "Post-IPO", totalLaidOff: "13,749" },
        ],
        dashboardFeatures: [
          {
            label: "Interactive Filter Controls",
            detail:
              "Dynamic filtering across Date Range, Industry (industry), and Country (country).",
          },
          {
            label: "KPI Scorecard Row (4 Metrics)",
            detail:
              "Total laid-off employees, affected companies count, average layoff percentage, and country coverage.",
          },
          {
            label: "2×2 Analytical Visual Grid",
            detail:
              "(1) Monthly Layoff Trend Time-Series Chart (2020–2026) aggregated by Year Month; (2) Top 10 Industries Horizontal Bar Chart with direct data labels; (3) Top 10 Countries Horizontal Bar Chart; (4) Top 10 Companies Ranking Table with industry & funding stage breakdown.",
          },
        ],
        workflowStages: [
          {
            index: "01",
            title: "Data Cleaning (SQL – MySQL / DBeaver)",
            detail:
              "Removed duplicate records using window functions (ROW_NUMBER()), standardized text strings (whitespace trimming, unified industry & country labels), converted raw date strings to DATE type, and handled NULL/blank values across core metric columns.",
          },
          {
            index: "02",
            title: "Dataset Validation (Microsoft Excel / Google Sheets)",
            detail:
              "Verified numeric column consistency (total_laid_off, percentage_laid_off) and schema completeness on the final dataset (Clean_Layoffs_Data) prior to BI ingestion.",
          },
          {
            index: "03",
            title: "Visualization & Storytelling (Google Looker Studio)",
            detail:
              "Designed on a soft gray canvas (#F5F5F5) with crisp white cards (#FFFFFF), direct data labels, and ungrouped Top 10 rankings for immediate executive readability.",
          },
        ],
        repositoryStructure: `├── sql/
│   └── layoffs_cleaning_eda.sql       # SQL data cleaning & EDA script
├── Clean_Layoffs_Data.csv             # Analysis-ready cleaned dataset
└── README.md                          # Project documentation`,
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
        businessContext:
          "Addresses the need for clear visibility into peak-hour operational efficiency, revenue-driving menu items & category balance, as well as AOV and off-peak optimization.",
        keyFindings: [
          {
            label: "Peak Ordering Hours",
            detail:
              "Lunch Rush begins at 11:00 and peaks between 12:00–13:00 (~2,500 orders/hr); Afternoon Dip occurs at 14:00–16:00 (~1,400 orders/hr); Dinner Rush peaks at 17:00–18:00 through closing at 23:00.",
          },
          {
            label: "Balanced Category Distribution",
            detail:
              "Classic 26.9%, Supreme 25.5%, Chicken 24.0%, Veggie 23.7%.",
          },
          {
            label: "Top 5 SKUs by Revenue",
            detail:
              "(1) The Thai Chicken Pizza $43,434.25, (2) The Barbecue Chicken Pizza $42,768.00, (3) The California Chicken Pizza $41,409.50, (4) The Classic Deluxe Pizza $38,180.50, (5) The Spicy Italian Pizza $34,831.25.",
          },
        ],
        recommendations: [
          {
            index: "01",
            detail:
              "Implement staggered staff shifts during 11:30–13:30 and 16:30–18:30 to absorb peak order surges cleanly.",
          },
          {
            index: "02",
            detail:
              "Launch value personal combos / slice & beverage promos during the 14:00–16:00 afternoon dip to lift kitchen utilization.",
          },
          {
            index: "03",
            detail:
              "Maintain safety stock buffers for chicken fillet, Thai sauce, and BBQ sauce to prevent stockouts on top-grossing SKUs.",
          },
        ],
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
        parFramework: {
          problem:
            "High collision volume across NYC required clear mapping of high-risk locations, peak windows, and root causes to direct patrols and safety interventions accurately.",
          action:
            "Cleaned missing values & standardized borough names, extracted hour/month dimensions & severity ratios in Excel (PivotTable, PivotChart, Data Modeling), and structured 4 analytical views (Where, Seasonal When, Hourly When, Why).",
          result:
            "Brooklyn (76,416 / 32%) & Queens (63,751) account for ~59% of incidents; seasonal peak occurs in March (25,099 crashes); daily peak hits 16:00–17:00; leading root cause is Driver Inattention/Distraction (58,308 cases / ~25%), followed by Failure to Yield Right-of-Way and Following Too Closely.",
        },
        whatSoWhatNowWhat: [
          {
            title: "1. Human Factor (Driver Distraction)",
            what: "1 in 4 collisions is caused by driver inattention or distraction (58,308 cases / ~25%).",
            soWhat:
              "Driver behavior is far more critical and dominant than mechanical vehicle failures.",
            nowWhat:
              "Prioritize anti-distraction awareness campaigns and automated traffic enforcement across high-density corridors.",
          },
          {
            title: "2. Geographic Concentration (Brooklyn & Queens)",
            what: "~59% of all incidents are concentrated in just 2 boroughs: Brooklyn (76,416) and Queens (63,751).",
            soWhat:
              "Targeted safety interventions in these two boroughs address more than half of the citywide problem.",
            nowWhat:
              "Reinforce warning signage, monitoring posts, and active patrols at high-risk intersections in both boroughs.",
          },
          {
            title: "3. Afternoon Rush Window (14:00–18:00)",
            what: "A steady afternoon surge peaks at 16:00–17:00 driven by evening commuter volume.",
            soWhat:
              "Combining heavy traffic density with end-of-day driver fatigue sharply elevates collision risk.",
            nowWhat:
              "Tighten traffic engineering controls and deploy active patrol units between 14:00 and 18:00.",
          },
        ],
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
      caseStudyLiveDashboard: "Open Live Dashboard",
      caseStudyBusinessContext: "Business Context",
      caseStudyKeyFindings: "Key Findings",
      caseStudyRecommendations: "Strategic Recommendations",
      caseStudyActionable: "Actionable Strategy",
      caseStudyParTitle: "PAR Framework (Problem – Action – Result)",
      caseStudyParSub:
        "A structured methodology mapping public safety challenges from raw data to quantitative outcomes.",
      caseStudyParLabels: {
        problemTitle: "Core Problem",
        actionTitle: "Data Cleaning & Modeling",
        resultTitle: "Quantitative Results",
      },
      caseStudyWswTitle: "What – So What – Now What Framework",
      caseStudyWswSub:
        "Translating statistical facts into risk implications and actionable field interventions.",
      caseStudyWswTags: {
        what: "What (Fact)",
        soWhat: "So What (Meaning)",
        nowWhat: "Now What (Action)",
      },
      caseStudyOverviewTitle: "Project Overview & Key Questions",
      caseStudyQuestionsHeading: "Four Core Analytical Questions",
      caseStudyTopCompaniesTitle: "Top 10 Companies Affected by Layoffs",
      caseStudyTopCompaniesCols: {
        rank: "#",
        company: "Company",
        industry: "Industry",
        stage: "Funding Stage",
        totalLaidOff: "Total Laid Off",
      },
      caseStudyDashboardFeaturesTitle: "Dashboard Features (Looker Studio)",
      caseStudyWorkflowTitle: "Workflow & Methodology",
      caseStudyRepoTitle: "Repository Structure",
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
