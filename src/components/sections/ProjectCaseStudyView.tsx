"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  getNextProject,
  getPortfolioData,
  getProjectBySlug,
} from "@/data/portfolio";
import { GooeyPillButton } from "@/components/ui/GooeyPillButton";
import { DashboardLightbox } from "@/components/ui/DashboardLightbox";
import { MonumentalFooter } from "@/components/sections/MonumentalFooter";
import { useLanguage } from "@/components/providers/LanguageProvider";

function GithubSmallIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.03 11.03 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function ProjectCaseStudyView({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const { ui } = getPortfolioData(lang);
  const project = getProjectBySlug(slug, lang) ?? getProjectBySlug(slug, "id");

  if (!project) return null;

  const nextProject = getNextProject(project.slug, lang);

  return (
    <main>
      <article className="mx-auto max-w-[1080px] px-5 pt-28 pb-16 md:px-8 md:pt-32">
        {/* Top Back Navigation Row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#project"
            className="group inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#F3F3F3] px-4 py-2 text-xs font-medium text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white dark:hover:bg-[#242424]"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            <span>{ui.caseStudyBack}</span>
          </Link>

          <span className="text-xs font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
            CASE STUDY {project.index} • {project.year}
          </span>
        </div>

        {/* Header: Category Eyebrow + Tool Pills, H1, Summary & Horizontal Metadata Strip */}
        <header>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0E0E0E] dark:bg-[#D0FB6B]" />
              {project.category}
            </span>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#F3F3F3] px-3 py-1 text-[11.5px] font-normal text-[#0E0E0E] dark:bg-[#1A1A1A] dark:text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="max-w-[820px] text-[32px] leading-[1.1] font-normal tracking-[-0.03em] text-[#0E0E0E] sm:text-[42px] lg:text-[48px] dark:text-white">
            {project.title}
          </h1>

          <p className="mt-4 max-w-[720px] text-[16px] leading-[1.65] font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
            {project.impactMetric}
          </p>

          {(project.liveDashboardUrl || project.githubUrl) && (
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {project.liveDashboardUrl && (
                <a
                  href={project.liveDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0E0E0E] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#242424] dark:bg-[#D0FB6B] dark:text-[#0E0E0E] dark:hover:bg-[#bce855]"
                >
                  <span>{ui.caseStudyLiveDashboard}</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#F3F3F3] px-4.5 py-2.5 text-xs font-medium text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white dark:hover:bg-[#242424]"
                >
                  <GithubSmallIcon />
                  <span>{ui.caseStudyViewGithub}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
            </div>
          )}

          {/* Horizontal Metadata Strip (4 Columns) */}
          <div className="mt-8 grid grid-cols-2 gap-5 border-y border-black/[0.08] py-5 md:grid-cols-4 dark:border-white/[0.10]">
            <div>
              <p className="text-[11px] font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                {ui.caseStudyVolume}
              </p>
              <p className="mt-1 text-sm font-medium text-[#0E0E0E] tabular-nums dark:text-white">
                {project.datasetMeta.volume}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                {ui.caseStudyTimeframe}
              </p>
              <p className="mt-1 text-sm font-medium text-[#0E0E0E] tabular-nums dark:text-white">
                {project.datasetMeta.timeframe}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                {ui.caseStudyRole}
              </p>
              <p className="mt-1 text-sm font-medium text-[#0E0E0E] dark:text-white">
                {project.datasetMeta.role}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                {ui.caseStudyTools}
              </p>
              <p className="mt-1 text-sm font-medium text-[#0E0E0E] dark:text-white">
                {project.datasetMeta.tools.join(", ")}
              </p>
            </div>
          </div>
        </header>

        {/* 4 Uniform Key Metric Cards */}
        <section
          aria-label="Key Metrics"
          className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {project.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[18px] border border-black/[0.08] bg-[#F3F3F3] p-5 transition-colors duration-500 dark:border-white/[0.10] dark:bg-[#1A1A1A]"
            >
              <p className="text-[11px] font-medium tracking-wide text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                {kpi.label}
              </p>
              <p className="mt-2.5 text-[26px] leading-tight font-normal tracking-[-0.025em] text-[#0E0E0E] tabular-nums sm:text-[30px] dark:text-white">
                {kpi.value}
              </p>
              <p className="mt-1.5 text-xs font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
                {kpi.delta}
              </p>
            </div>
          ))}
        </section>

        {/* Full Dashboard Showcase */}
        <DashboardLightbox
          src={project.thumbnail}
          title={project.title}
          category={project.category}
          tags={project.tags}
          zoomHintLabel={ui.caseStudyZoomHint}
          liveDashboardUrl={project.liveDashboardUrl}
          liveDashboardLabel={ui.caseStudyLiveDashboard}
        />

        {/* Unified Case Study Body Content */}
        <div className="mt-12 space-y-10">
          {/* 01 • Project Overview */}
          <section className="rounded-[22px] border border-black/[0.08] bg-[#F3F3F3] p-6 sm:p-8 dark:border-white/[0.10] dark:bg-[#1A1A1A]">
            <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
              01 • {ui.caseStudyOverviewTitle}
            </p>
            <h2 className="mt-2 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
              {ui.caseStudyOverviewTitle}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.75] font-normal text-[#6B6B6B] tabular-nums sm:text-base dark:text-[#9E9E9E]">
              {project.overview}
            </p>
          </section>

          {/* 02 • Key Insights */}
          <section>
            <div className="mb-5">
              <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                02 • {ui.caseStudyKeyFindings}
              </p>
              <h2 className="mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                {ui.caseStudyKeyFindings}
              </h2>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 ${
                project.keyInsights.length === 4
                  ? "md:grid-cols-2"
                  : "md:grid-cols-3"
              }`}
            >
              {project.keyInsights.map((insight, idx) => (
                <div
                  key={insight.label}
                  className="flex flex-col justify-between rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] p-6 dark:border-white/[0.10] dark:bg-[#1A1A1A]"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center rounded-full bg-[#D0FB6B] px-2.5 py-0.5 text-xs font-medium text-[#0E0E0E] tabular-nums">
                        0{idx + 1}
                      </span>
                      <h3 className="text-[16px] font-medium tracking-[-0.015em] text-[#0E0E0E] dark:text-white">
                        {insight.label}
                      </h3>
                    </div>

                    <p className="mt-3.5 text-[14.5px] leading-[1.68] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                      {insight.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 03 • Strategic Recommendations (Rendered when recommendations exist) */}
          {project.recommendations && project.recommendations.length > 0 && (
            <section>
              <div className="mb-5">
                <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                  03 • {ui.caseStudyRecommendations}
                </p>
                <h2 className="mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                  {ui.caseStudyRecommendations}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {project.recommendations.map((rec) => (
                  <div
                    key={rec.index}
                    className="flex flex-col justify-between rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] p-6 dark:border-white/[0.10] dark:bg-[#1A1A1A]"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center rounded-full bg-[#D0FB6B] px-2.5 py-0.5 text-xs font-medium text-[#0E0E0E] tabular-nums">
                          {rec.index}
                        </span>
                        <h3 className="text-[16px] font-medium tracking-[-0.015em] text-[#0E0E0E] dark:text-white">
                          {rec.title}
                        </h3>
                      </div>

                      <p className="mt-3.5 text-[14.5px] leading-[1.68] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                        {rec.detail}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-1.5 border-t border-black/[0.08] pt-3 text-[12px] font-medium text-[#6B6B6B] dark:border-white/[0.10] dark:text-[#9E9E9E]">
                      <CheckCircle2
                        size={14}
                        className="text-[#0E0E0E] dark:text-[#D0FB6B]"
                      />
                      <span>{ui.caseStudyActionable}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Uniform Closing Block: Workflow & Technical Details + GitHub CTA */}
          <section className="flex flex-col gap-6 rounded-[22px] border border-black/[0.06] bg-[#F3F3F3] p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between dark:border-white/[0.08] dark:bg-[#161619]">
            <div className="max-w-[660px]">
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                {ui.caseStudyWorkflowEyebrow}
              </p>

              <ul className="mt-3 space-y-2">
                {project.workflowSummary.items.map((item) => (
                  <li
                    key={item.label}
                    className="text-[14px] leading-[1.6] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]"
                  >
                    <strong className="font-medium text-[#0E0E0E] dark:text-white">
                      {item.label}
                    </strong>{" "}
                    {item.detail}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#0E0E0E] px-5 py-3 text-[13.5px] font-medium text-white transition-opacity hover:opacity-90 lg:self-center dark:bg-[#D0FB6B] dark:text-[#0E0E0E]"
            >
              <GithubSmallIcon />
              <span>{project.workflowSummary.githubCtaLabel}</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </section>
        </div>

        {/* Next Project Navigation Banner */}
        <section className="mt-16">
          <div
            data-cursor="arrow"
            className="relative overflow-hidden rounded-[24px] bg-[#0E0E0E] p-7 text-white sm:p-10 dark:border dark:border-white/[0.10] dark:bg-[#1A1A1A]"
          >
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group block"
              >
                <p className="text-xs font-medium tracking-wider text-[#D0FB6B] uppercase">
                  {ui.caseStudyNextEyebrow} /{nextProject.index}
                </p>
                <h2 className="mt-2.5 max-w-[600px] text-2xl leading-[1.15] font-normal tracking-[-0.025em] text-white sm:text-3xl">
                  {nextProject.title}
                </h2>
                <p className="mt-2.5 max-w-[540px] text-sm leading-relaxed font-normal text-[#9E9E9E]">
                  {nextProject.impactMetric}
                </p>
              </Link>

              <GooeyPillButton
                label={ui.caseStudyNextCta}
                href={`/projects/${nextProject.slug}`}
                variant="accent"
              />
            </div>
          </div>
        </section>
      </article>

      <MonumentalFooter />
    </main>
  );
}
