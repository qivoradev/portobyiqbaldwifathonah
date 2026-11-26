"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { getPortfolioData } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useLenisScroll } from "@/components/providers/LenisProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const { scrollToTarget } = useLenisScroll();
  const { hero } = getPortfolioData(lang);

  const reveal = (delay = 0, yOffset = 18) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: yOffset },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE },
        };

  return (
    <section id="beranda" className="px-4 pt-28 pb-6 md:px-6 md:pt-32">
      {/* Main Neutral Split-Card Editorial Hero */}
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] bg-[#F4F4F4] transition-colors duration-500 md:rounded-[32px] dark:bg-[#161616]">
        <div className="grid min-h-[540px] grid-cols-1 items-stretch lg:min-h-[580px] lg:grid-cols-12">
          {/* ==============================================================
              LEFT COLUMN: EYEBROW, LIGHT-WEIGHT H1, CTAS & 3 STAT METRICS
             ============================================================== */}
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-10 md:p-14 lg:col-span-7 lg:p-16">
            {/* Micro Eyebrow */}
            <motion.p
              {...reveal(0.02)}
              className="mb-3 text-[11px] font-medium tracking-[0.22em] text-[#6B6B6B] uppercase dark:text-[#9E9E9E]"
            >
              DATA ANALYST
            </motion.p>

            {/* Editorial Light-Weight H1 (DM Sans font-normal 400) */}
            <motion.h1
              {...reveal(0.06)}
              className="text-[36px] leading-[1.08] font-normal tracking-[-0.03em] text-[#0E0E0E] sm:text-[46px] lg:text-[52px] dark:text-white"
            >
              {hero.headlineLine1}
            </motion.h1>

            {/* Primary & Secondary CTA Row */}
            <motion.div
              {...reveal(0.12)}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <Link
                href={hero.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#project");
                }}
                className="inline-flex h-[44px] items-center justify-center rounded-xl bg-[#0E0E0E] px-5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#242424] dark:bg-[#D0FB6B] dark:text-[#0E0E0E] dark:hover:bg-[#dcfb8e]"
              >
                {hero.primaryCta.label}
              </Link>

              <Link
                href={hero.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#kontak");
                }}
                className="inline-flex h-[44px] items-center justify-center rounded-xl border border-black/[0.08] bg-white px-5 text-[14px] font-medium text-[#0E0E0E] transition-colors duration-200 hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white dark:hover:bg-[#242424]"
              >
                {hero.secondaryCta.label}
              </Link>
            </motion.div>

            {/* 3 Stat Metrics */}
            <motion.div
              {...reveal(0.18)}
              className="mt-10 grid max-w-[430px] grid-cols-3 gap-6 lg:mt-12"
            >
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[26px] leading-tight font-normal tracking-[-0.03em] text-[#0E0E0E] tabular-nums md:text-[32px] dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[12.5px] font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN: EDITORIAL STUDIO PORTRAIT CARD + COMPACT FLOATING PILL
             ============================================================== */}
          <div className="flex items-center justify-center p-6 pt-0 lg:col-span-5 lg:justify-end lg:p-10">
            <motion.div
              {...reveal(0.14, 20)}
              className="relative aspect-[4/4.7] w-full max-w-[340px] overflow-hidden rounded-[24px] border border-black/[0.06] bg-gradient-to-b from-[#EAEAEA] via-[#E2E2E2] to-[#D8D8D8] shadow-[0_20px_50px_rgba(0,0,0,0.06)] sm:max-w-[370px] lg:max-w-[390px] dark:border-white/[0.08] dark:from-[#242424] dark:via-[#1C1C1C] dark:to-[#141414] dark:shadow-[0_24px_54px_rgba(0,0,0,0.45)]"
            >
              {/* Soft Dark-Mode Radial Backlight Behind Subject */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 dark:bg-[radial-gradient(circle_at_50%_58%,rgba(255,255,255,0.11),transparent_64%)]"
              />

              {/* Sharp HiDPI Portrait */}
              <img
                src="/images/iqbal-portrait.png"
                alt="Iqbal Dwi Fathonah — Fresh Graduate Data Analyst"
                fetchPriority="high"
                decoding="sync"
                className="pointer-events-none relative z-10 block h-full w-full scale-100 object-cover object-[50%_10%] contrast-[1.02] select-none"
              />

              {/* Compact Centered Floating Availability Pill (Electric Lime Dot) */}
              <div className="absolute bottom-4 left-1/2 z-20 flex w-max max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-[#0E0E0E]/82 py-1.5 pr-1.5 pl-3.5 text-white shadow-[0_12px_30px_rgba(0,0,0,0.28)] backdrop-blur-xl">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#D0FB6B]" />
                  <span className="text-[12.5px] font-medium whitespace-nowrap text-white">
                    {hero.availabilityLabel}
                  </span>
                </div>

                <Link
                  href="/#kontak"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget("#kontak");
                  }}
                  aria-label={hero.availabilityAriaLabel}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D0FB6B] text-[#0E0E0E] transition-transform duration-200 hover:scale-105"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
