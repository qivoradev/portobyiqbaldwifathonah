"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { getPortfolioData } from "@/data/portfolio";
import { GooeyPillButton } from "@/components/ui/GooeyPillButton";
import { ToolBrandIcon } from "@/components/ui/DataMockupVisual";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function IntroMarqueeSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useLenisScroll();
  const { lang } = useLanguage();
  const { intro, tools, ui } = getPortfolioData(lang);

  const duplicatedTools = [...tools, ...tools];

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-28">
      {/* Asymmetric 2-Column Editorial Intro (30% / 70%) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="lg:col-span-4"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wide text-[var(--ink-secondary)] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
            <span>{intro.eyebrow}</span>
          </div>
          <p className="mt-3 max-w-[240px] font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
            SQL • MICROSOFT EXCEL • GOOGLE LOOKER STUDIO
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
          className="lg:col-span-8"
        >
          <p className="editorial-indent text-[clamp(1.375rem,2.45vw,2.15rem)] leading-[1.35] font-medium tracking-[-0.024em] text-[var(--ink-primary)]">
            {intro.statement}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <GooeyPillButton
              label={intro.primaryCta.label}
              href={intro.primaryCta.href}
              variant="accent"
              arrow="right"
            />

            <Link
              href={intro.secondaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#kontak");
              }}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              <span className="border-b border-[var(--ink-primary)]/25 pb-0.5 transition-colors group-hover:border-[var(--accent-primary)]">
                {intro.secondaryCta.label}
              </span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Tools Infinite Monochrome Marquee Strip */}
      <div className="mt-16 border-y border-[var(--border-light)] py-7 transition-colors duration-500 lg:mt-24">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
            {ui.toolsStripLabel}
          </span>
          <span className="hidden font-mono text-[11px] text-[var(--ink-muted)] sm:inline">
            {ui.toolsStripMeta}
          </span>
        </div>

        <div className="marquee-container marquee-mask overflow-hidden">
          <div className="marquee-track items-center gap-4">
            {duplicatedTools.map((tool, index) => (
              <div
                key={`${tool.name}-${index}`}
                className="flex shrink-0 items-center gap-3 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-2.5 transition-colors duration-300 hover:border-[var(--ink-primary)]"
              >
                <ToolBrandIcon icon={tool.icon} />
                <span className="text-sm font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                  {tool.name}
                </span>
                <span className="hidden font-mono text-[10px] text-[var(--ink-muted)] sm:inline">
                  / {tool.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
