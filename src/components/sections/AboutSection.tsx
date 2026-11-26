"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Eye, GraduationCap } from "lucide-react";
import { getPortfolioData } from "@/data/portfolio";
import { CertificateModal } from "@/components/ui/CertificateModal";
import { CountUpMetric } from "@/components/ui/CountUpMetric";
import { useLanguage } from "@/components/providers/LanguageProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

function SqlToolBadgeIcon() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#2563EB]/12 text-[#2563EB] dark:bg-[#3B82F6]/20 dark:text-[#60A5FA]">
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <path
          d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"
          stroke="currentColor"
          strokeWidth="1.9"
        />
      </svg>
    </span>
  );
}

function ExcelToolBadgeIcon() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#166534]/12 text-[#166534] dark:bg-[#22C55E]/20 dark:text-[#86EFAC]">
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <rect
          x="3.5"
          y="4"
          width="17"
          height="16"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <path
          d="M9.5 4v16M3.5 10h17M3.5 15h17"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    </span>
  );
}

function LookerToolBadgeIcon() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#4285F4]/12 dark:bg-[#4285F4]/20">
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <circle cx="14.5" cy="9.5" r="4.2" stroke="#4285F4" strokeWidth="2.1" />
        <circle cx="8" cy="15.5" r="2.8" stroke="#34A853" strokeWidth="2.1" />
        <circle cx="15.5" cy="18.2" r="1.75" fill="#FBBC04" />
      </svg>
    </span>
  );
}

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);
  const { lang } = useLanguage();
  const { about, ui } = getPortfolioData(lang);

  const selectedCert =
    about.certifications.find((c) => c.id === selectedCertId) ?? null;

  const metrics =
    lang === "id"
      ? [
          { value: "21,350+", label: "Transaksi Diolah" },
          { value: "238,000+", label: "Catatan Dibersihkan" },
          { value: "3", label: "Proyek Analisis & BI" },
        ]
      : [
          { value: "21,350+", label: "Transactions Processed" },
          { value: "238,000+", label: "Records Cleaned" },
          { value: "3", label: "Analytics & BI Projects" },
        ];

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <section
      id="tentang"
      className="mx-auto max-w-[1060px] space-y-10 px-5 py-20 md:space-y-12 md:px-8 md:py-28"
    >
      {/* ================================================================
          BLOK 1: HEADER PROFIL & PERANGKAT UTAMA
         ================================================================ */}
      <motion.div
        {...reveal(0)}
        className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[340px_1fr] lg:gap-10"
      >
        <div className="flex items-center gap-5 sm:gap-6">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-black/[0.08] bg-[#F3F3F3] sm:h-24 sm:w-24 dark:border-white/[0.10] dark:bg-[#1A1A1A]">
            <img
              src="/images/iqbal-portrait.png"
              alt="Iqbal Dwi Fathonah"
              className="h-full w-full scale-100 object-cover object-top contrast-[1.02]"
            />
          </div>

          <h2 className="text-[28px] leading-[1.12] font-normal tracking-[-0.03em] text-[#0E0E0E] sm:text-[34px] dark:text-white">
            {lang === "id" ? (
              <>
                Sedikit
                <br />
                tentang saya
              </>
            ) : (
              <>
                A bit
                <br />
                about me
              </>
            )}
          </h2>
        </div>

        <div className="space-y-6">
          <p className="text-[15.5px] leading-[1.7] font-normal text-[#6B6B6B] sm:text-[16.5px] dark:text-[#9E9E9E]">
            {lang === "id" ? (
              <>
                <strong className="font-medium text-[#0E0E0E] dark:text-white">
                  Halo, saya Iqbal Dwi Fathonah,
                </strong>{" "}
                fresh graduate S1 Teknologi Informasi Universitas Muhammadiyah
                Yogyakarta (2026) yang berdedikasi mengolah data mentah menjadi
                insight bisnis yang rapi dan terukur.{" "}
                <strong className="font-medium text-[#0E0E0E] dark:text-white">
                  Saya berfokus sebagai Data Analyst menggunakan SQL, Excel, dan
                  Looker Studio untuk mendukung keputusan operasional.
                </strong>
              </>
            ) : (
              <>
                <strong className="font-medium text-[#0E0E0E] dark:text-white">
                  Hi, I&apos;m Iqbal Dwi Fathonah,
                </strong>{" "}
                an Information Technology fresh graduate from Universitas
                Muhammadiyah Yogyakarta (2026) dedicated to transforming raw
                data into structured, measurable business insights.{" "}
                <strong className="font-medium text-[#0E0E0E] dark:text-white">
                  I focus on Data Analytics using SQL, Excel, and Looker Studio
                  to support operational decisions.
                </strong>
              </>
            )}
          </p>

          <div>
            <p className="mb-3 text-[11px] font-medium tracking-[0.14em] text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
              {lang === "id" ? "PERANGKAT UTAMA" : "CORE TOOLS"}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-[12px] border border-black/[0.08] bg-[#F3F3F3] px-4 py-2.5 text-[14px] font-medium text-[#0E0E0E] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white">
                <SqlToolBadgeIcon />
                <span>SQL</span>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-[12px] border border-black/[0.08] bg-[#F3F3F3] px-4 py-2.5 text-[14px] font-medium text-[#0E0E0E] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white">
                <ExcelToolBadgeIcon />
                <span>Microsoft Excel</span>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-[12px] border border-black/[0.08] bg-[#F3F3F3] px-4 py-2.5 text-[14px] font-medium text-[#0E0E0E] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white">
                <LookerToolBadgeIcon />
                <span>Looker Studio</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ================================================================
          BLOK 2: FULL-WIDTH HORIZONTAL METRICS BAR
         ================================================================ */}
      <motion.div
        {...reveal(0.06)}
        className="grid grid-cols-1 divide-y divide-black/[0.08] rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] transition-colors duration-500 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-white/[0.10] dark:border-white/[0.10] dark:bg-[#1A1A1A]"
      >
        {metrics.map((item, idx) => (
          <div key={idx} className="px-7 py-6 sm:px-8 sm:py-7">
            <p className="text-[30px] leading-tight font-normal tracking-[-0.03em] text-[#0E0E0E] tabular-nums sm:text-[34px] dark:text-white">
              <CountUpMetric value={item.value} />
            </p>
            <p className="mt-1 text-[13.5px] font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
              {item.label}
            </p>
          </div>
        ))}
      </motion.div>

      {/* ================================================================
          BLOK 3: FULL-WIDTH EDUCATION ROW
         ================================================================ */}
      <motion.div
        {...reveal(0.1)}
        className="flex flex-col gap-4 border-y border-black/[0.08] py-6 transition-colors duration-500 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.10]"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-black/[0.08] bg-[#F3F3F3] text-[#0E0E0E] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white">
            <GraduationCap size={20} strokeWidth={1.75} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[17px] font-medium text-[#0E0E0E] dark:text-white">
                {about.education.title}
              </h3>
              <span className="rounded-full bg-[#D0FB6B] px-2.5 py-0.5 text-[12px] font-medium text-[#0E0E0E]">
                {about.education.badge}
              </span>
            </div>
            <p className="mt-0.5 text-[14px] font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
              {about.education.institution}
            </p>
          </div>
        </div>

        <span className="shrink-0 text-[13.5px] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
          {about.education.period}
        </span>
      </motion.div>

      {/* ================================================================
          BLOK 4: FULL-WIDTH 2-COLUMN CERTIFICATIONS GRID
         ================================================================ */}
      <motion.div
        {...reveal(0.14)}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        {about.certifications.map((cert) => (
          <div
            key={cert.id}
            className="group flex flex-col items-start gap-4 rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] p-4 transition-colors duration-300 hover:border-black/25 sm:flex-row sm:items-center sm:gap-5 sm:p-6 dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:hover:border-white/25"
          >
            <button
              type="button"
              onClick={() => setSelectedCertId(cert.id)}
              aria-label={`${ui.viewCertificate}: ${cert.title}`}
              className="flex aspect-[16/10] w-full shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[14px] border border-black/[0.06] bg-[#EAEAEA] p-3 sm:aspect-auto sm:h-[88px] sm:w-[124px] sm:rounded-[12px] sm:p-1.5 dark:border-white/[0.08] dark:bg-[#202024]"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="h-full w-auto max-w-full rounded-[6px] object-contain shadow-[0_6px_18px_rgba(0,0,0,0.10)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] dark:shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
              />
            </button>

            <div className="w-full min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.03em] sm:justify-start sm:gap-2.5 sm:text-[11.5px]">
                <span className="font-medium text-[#0E0E0E] uppercase dark:text-white">
                  {cert.issuer}
                </span>
                <span className="shrink-0 text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                  {cert.date}
                </span>
              </div>

              <h4 className="mt-1 text-[18px] leading-snug font-normal tracking-[-0.02em] text-[#0E0E0E] dark:text-white">
                {cert.title}
              </h4>

              <p className="mt-0.5 text-[13.5px] font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
                {cert.validity}
              </p>

              <button
                type="button"
                onClick={() => setSelectedCertId(cert.id)}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-black/[0.10] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] sm:mt-3.5 sm:w-auto sm:rounded-[10px] sm:py-2 dark:border-white/[0.12] dark:bg-[#1E1E22] dark:text-white dark:hover:bg-[#28282E]"
              >
                <Eye size={14} strokeWidth={1.8} />
                <span>{ui.viewCertificate}</span>
              </button>
            </div>
          </div>
        ))}
      </motion.div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCertId(null)}
      />
    </section>
  );
}
