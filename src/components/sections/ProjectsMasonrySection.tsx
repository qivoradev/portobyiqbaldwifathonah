"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { getPortfolioData, type ProjectCaseStudy } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/LanguageProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

function ConcaveFillet({ className }: { className: string }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none block text-[var(--bg-canvas)] transition-colors duration-500 ${className}`}
    >
      <path d="M0 0H22V22C22 9.85 12.15 0 0 0Z" fill="currentColor" />
    </svg>
  );
}

function ProjectCard({
  project,
  delay = 0,
  mobileCtaLabel,
}: {
  project: ProjectCaseStudy;
  delay?: number;
  mobileCtaLabel: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className="mb-10 border-b border-black/[0.08] pb-10 last:mb-0 last:border-b-0 last:pb-0 lg:mb-0 lg:border-b-0 lg:pb-0 dark:border-white/[0.10]"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E0E0E] dark:focus-visible:outline-[#D0FB6B]"
      >
        {/* 1. Outer Clip Wrapper (Sibling Notch Overlaps Dark Box Corner With Zero Sliver) */}
        <div data-cursor="arrow" className="relative overflow-hidden">
          {/* Soft Gray Editorial Media Box (No Outer Border, Generous Top Clearance pt-12 sm:pt-14) */}
          <div className="flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-[24px] bg-[#E6E7EA] px-5 pt-12 pb-5 transition-colors duration-500 sm:px-7 sm:pt-14 sm:pb-7 dark:bg-[#1E1F22]">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] sm:p-3">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          {/* DESKTOP HOVER-REVEAL ZERO-SLIVER CONCAVE TAG NOTCH */}
          <div className="pointer-events-none absolute -top-[2px] -right-[2px] z-20 hidden items-center gap-2 rounded-tr-none rounded-bl-[22px] bg-[var(--bg-canvas)] pt-[6px] pr-[6px] pb-3 pl-4 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex md:-translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#F3F3F3] px-3.5 py-1.5 text-[12px] leading-none font-normal whitespace-nowrap text-[#0E0E0E] dark:bg-[#222225] dark:text-white"
              >
                {tag}
              </span>
            ))}

            {/* Two Precision SVG Fillets (1px Overlap for Zero Subpixel Gap) */}
            <ConcaveFillet className="absolute top-[1px] -left-[21px]" />
            <ConcaveFillet className="absolute right-[1px] -bottom-[21px]" />
          </div>
        </div>

        {/* 2. Minimalist MadeByShape Bottom Typography Directly on Canvas */}
        <div className="mt-3.5 px-0.5 lg:mt-4">
          <div className="flex items-center text-[13px] font-normal text-[#0E0E0E] tabular-nums dark:text-[#A3A3A3]">
            <span>{project.year}</span>
            <span className="mx-2 align-middle text-[9px]">●</span>
            <span>{project.category}</span>
          </div>

          {/* Mobile-Only Neutral Tag Pills */}
          <div className="mt-2 flex flex-wrap items-center gap-1.5 md:hidden">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#F3F3F3] px-3 py-1 text-[11.5px] leading-none font-normal text-[#0E0E0E] dark:bg-[#222225] dark:text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Project Title */}
          <h3 className="mt-2 text-[24px] leading-[1.2] font-normal tracking-[-0.025em] text-[#0E0E0E] sm:text-[28px] lg:mt-1.5 dark:text-white">
            {project.title}
          </h3>

          <p className="mt-1.5 max-w-[540px] text-[14.5px] leading-[1.55] font-normal text-[#6B6B6B] lg:mt-2 dark:text-[#9E9E9E]">
            {project.impactMetric}
          </p>

          {/* Mobile-Only Closing Case Study Link */}
          <span className="mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0E0E0E] lg:hidden dark:text-[#D0FB6B]">
            <span>{mobileCtaLabel}</span>
            <span aria-hidden="true">↗</span>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export function ProjectsMasonrySection() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const { projectsSection, projects } = getPortfolioData(lang);
  const mobileCtaLabel =
    lang === "id" ? "Lihat Studi Kasus" : "View Case Study";

  const leftColumnProjects = projects.filter((_, index) => index % 2 === 0);
  const rightColumnProjects = projects.filter((_, index) => index % 2 === 1);

  return (
    <section
      id="project"
      className="mx-auto max-w-[1280px] px-4 pt-16 pb-24 sm:px-6 lg:px-8 lg:pt-24 lg:pb-36"
    >
      {/* Mobile Section Header (< lg) */}
      <div className="mb-10 lg:hidden">
        <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0E0E0E] dark:bg-[#D0FB6B]" />
          <span>{projectsSection.eyebrow}</span>
        </div>
        <h2 className="mt-3 max-w-[440px] text-[28px] leading-[1.15] font-normal tracking-[-0.03em] text-balance text-[#0E0E0E] sm:text-[34px] lg:text-[38px] dark:text-white">
          {projectsSection.headline}
        </h2>
        <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
          {projectsSection.description}
        </p>
      </div>

      {/* Mobile Sequential Stack (01 -> 02 -> 03 in exact numerical order) */}
      <div className="flex flex-col lg:hidden">
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            delay={idx * 0.06}
            mobileCtaLabel={mobileCtaLabel}
          />
        ))}
      </div>

      {/* Desktop MadeByShape /work/ Asymmetric 2-Column Staggered Masonry */}
      <div className="hidden lg:grid lg:grid-cols-2 lg:items-start lg:gap-14">
        {/* Left Column: Even-indexed Projects (01 at Top, 03 Below) */}
        <div className="flex flex-col gap-20">
          {leftColumnProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              delay={idx * 0.1}
              mobileCtaLabel={mobileCtaLabel}
            />
          ))}
        </div>

        {/* Right Column: Flush-Left Editorial Intro + Odd-indexed Projects (02 Below) */}
        <div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:pt-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0E0E0E] dark:bg-[#D0FB6B]" />
              <span>{projectsSection.eyebrow}</span>
            </div>
            <h2 className="mt-3 max-w-[440px] text-[28px] leading-[1.15] font-normal tracking-[-0.03em] text-balance text-[#0E0E0E] sm:text-[34px] lg:text-[38px] dark:text-white">
              {projectsSection.headline}
            </h2>
            <p className="mt-4 max-w-[460px] text-[15px] leading-[1.6] font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
              {projectsSection.description}
            </p>
          </motion.div>

          <div className="mt-20 flex flex-col gap-20">
            {rightColumnProjects.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                delay={0.1 + idx * 0.1}
                mobileCtaLabel={mobileCtaLabel}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
