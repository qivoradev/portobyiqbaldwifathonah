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

          {project.liveDashboardUrl && (
            <div className="mt-6">
              <a
                href={project.liveDashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0E0E0E] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#242424] dark:bg-[#D0FB6B] dark:text-[#0E0E0E] dark:hover:bg-[#bce855]"
              >
                <span>{ui.caseStudyLiveDashboard}</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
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

        {/* Case Study Body Content */}
        <div className="mt-12 space-y-10">
          {/* CONDITIONAL STRUCTURE C: GLOBAL LAYOFFS ANALYSIS (2020-2026) */}
          {project.overviewAndQuestions && (
            <section className="rounded-[22px] border border-black/[0.08] bg-[#F3F3F3] p-6 sm:p-8 dark:border-white/[0.10] dark:bg-[#1A1A1A]">
              <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                01 • {ui.caseStudyOverviewTitle}
              </p>
              <h2 className="mt-2 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                {ui.caseStudyOverviewTitle}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.75] font-normal text-[#6B6B6B] sm:text-base dark:text-[#9E9E9E]">
                {project.overviewAndQuestions.paragraph}
              </p>

              <div className="mt-6 border-t border-black/[0.08] pt-6 dark:border-white/[0.10]">
                <h3 className="text-sm font-medium text-[#0E0E0E] dark:text-white">
                  {ui.caseStudyQuestionsHeading}
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {project.overviewAndQuestions.questions.map((question, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 rounded-[16px] border border-black/[0.06] bg-white p-4 dark:border-white/[0.08] dark:bg-[#242424]"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D0FB6B] text-[11px] font-medium text-[#0E0E0E] tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="text-[14.5px] leading-[1.6] font-normal text-[#0E0E0E] dark:text-white">
                        {question}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {project.detailedInsights && project.detailedInsights.length > 0 && (
            <section>
              <div className="mb-5">
                <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                  02 • {ui.caseStudyKeyFindings}
                </p>
                <h2 className="mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                  {ui.caseStudyKeyFindings}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.detailedInsights.map((insight, idx) => (
                  <div
                    key={insight.title}
                    className="rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] p-6 dark:border-white/[0.10] dark:bg-[#1A1A1A]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center rounded-full bg-[#D0FB6B] px-2.5 py-0.5 text-xs font-medium text-[#0E0E0E] tabular-nums">
                        0{idx + 1}
                      </span>
                      <h3 className="text-[16.5px] font-medium tracking-[-0.015em] text-[#0E0E0E] dark:text-white">
                        {insight.title}
                      </h3>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {insight.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E0E0E] dark:bg-[#D0FB6B]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.topCompaniesTable && project.topCompaniesTable.length > 0 && (
            <section>
              <div className="mb-5">
                <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                  03 • {ui.caseStudyTopCompaniesTitle}
                </p>
                <h2 className="mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                  {ui.caseStudyTopCompaniesTitle}
                </h2>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] dark:border-white/[0.10] dark:bg-[#1A1A1A]">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-black/[0.08] bg-[#EAEAEA] text-[11px] font-medium tracking-wider text-[#6B6B6B] uppercase dark:border-white/[0.10] dark:bg-[#242424] dark:text-[#9E9E9E]">
                        <th className="w-14 px-5 py-3.5">
                          {ui.caseStudyTopCompaniesCols.rank}
                        </th>
                        <th className="px-5 py-3.5">
                          {ui.caseStudyTopCompaniesCols.company}
                        </th>
                        <th className="px-5 py-3.5">
                          {ui.caseStudyTopCompaniesCols.industry}
                        </th>
                        <th className="px-5 py-3.5">
                          {ui.caseStudyTopCompaniesCols.stage}
                        </th>
                        <th className="px-5 py-3.5 text-right">
                          {ui.caseStudyTopCompaniesCols.totalLaidOff}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06] text-[14.5px] dark:divide-white/[0.08]">
                      {project.topCompaniesTable.map((row) => (
                        <tr
                          key={row.rank}
                          className="transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                        >
                          <td className="px-5 py-3.5 text-xs font-medium text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                            {row.rank}
                          </td>
                          <td className="px-5 py-3.5 font-medium text-[#0E0E0E] dark:text-white">
                            {row.company}
                          </td>
                          <td className="px-5 py-3.5 text-[#6B6B6B] dark:text-[#9E9E9E]">
                            {row.industry}
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-xs font-normal text-[#0E0E0E] dark:bg-[#242424] dark:text-white">
                              {row.stage}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right font-medium text-[#0E0E0E] tabular-nums dark:text-white">
                            {row.totalLaidOff}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {project.dashboardFeatures && project.dashboardFeatures.length > 0 && (
            <section className="rounded-[22px] border border-black/[0.08] bg-[#F3F3F3] p-6 sm:p-8 dark:border-white/[0.10] dark:bg-[#1A1A1A]">
              <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                04 • {ui.caseStudyDashboardFeaturesTitle}
              </p>
              <h2 className="mt-2 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                {ui.caseStudyDashboardFeaturesTitle}
              </h2>

              <div className="mt-6 divide-y divide-black/[0.08] dark:divide-white/[0.10]">
                {project.dashboardFeatures.map((feature, idx) => (
                  <div
                    key={feature.label}
                    className="flex flex-col gap-2 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <div className="flex shrink-0 items-center gap-2.5 sm:w-[240px]">
                      <span className="text-xs font-medium text-[#0E0E0E] tabular-nums dark:text-[#D0FB6B]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-[15.5px] font-medium text-[#0E0E0E] dark:text-white">
                        {feature.label}
                      </h3>
                    </div>
                    <p className="flex-1 text-[15px] leading-[1.7] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                      {feature.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.workflowStages && project.workflowStages.length > 0 && (
            <section>
              <div className="mb-5">
                <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                  05 • {ui.caseStudyWorkflowTitle}
                </p>
                <h2 className="mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                  {ui.caseStudyWorkflowTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {project.workflowStages.map((stage) => (
                  <div
                    key={stage.index}
                    className="flex flex-col justify-between rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] p-6 dark:border-white/[0.10] dark:bg-[#1A1A1A]"
                  >
                    <div>
                      <span className="inline-flex items-center rounded-full bg-[#D0FB6B] px-3 py-1 text-xs font-medium text-[#0E0E0E] tabular-nums">
                        {stage.index}
                      </span>
                      <h3 className="mt-4 text-base font-medium tracking-[-0.015em] text-[#0E0E0E] dark:text-white">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.68] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.repositoryStructure && (
            <section>
              <div className="mb-5">
                <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                  06 • {ui.caseStudyRepoTitle}
                </p>
                <h2 className="mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                  {ui.caseStudyRepoTitle}
                </h2>
              </div>

              <div className="overflow-x-auto rounded-[20px] border border-black/[0.08] bg-[#0E0E0E] p-6 font-mono text-xs leading-[1.85] text-white/90 sm:text-[13px] dark:border-white/[0.10] dark:bg-[#141414]">
                <pre className="m-0">
                  <code>{project.repositoryStructure}</code>
                </pre>
              </div>
            </section>
          )}

          {/* CONDITIONAL STRUCTURE A: PIZZA SALES */}
          {project.businessContext && (
            <section className="rounded-[22px] border border-black/[0.08] bg-[#F3F3F3] p-6 sm:p-8 dark:border-white/[0.10] dark:bg-[#1A1A1A]">
              <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                01 • {ui.caseStudyBusinessContext}
              </p>
              <h2 className="mt-2 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                {ui.caseStudyBusinessContext}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.75] font-normal text-[#6B6B6B] sm:text-base dark:text-[#9E9E9E]">
                {project.businessContext}
              </p>
            </section>
          )}

          {project.keyFindings && project.keyFindings.length > 0 && (
            <section className="rounded-[22px] border border-black/[0.08] bg-[#F3F3F3] p-6 sm:p-8 dark:border-white/[0.10] dark:bg-[#1A1A1A]">
              <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                02 • {ui.caseStudyKeyFindings}
              </p>
              <h2 className="mt-2 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                {ui.caseStudyKeyFindings}
              </h2>

              <div className="mt-6 divide-y divide-black/[0.08] dark:divide-white/[0.10]">
                {project.keyFindings.map((finding, idx) => (
                  <div
                    key={finding.label}
                    className="flex flex-col gap-2 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <div className="flex shrink-0 items-center gap-2.5 sm:w-[230px]">
                      <span className="text-xs font-medium text-[#0E0E0E] tabular-nums dark:text-[#D0FB6B]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-[15.5px] font-medium text-[#0E0E0E] dark:text-white">
                        {finding.label}
                      </h3>
                    </div>
                    <p className="flex-1 text-[15px] leading-[1.7] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                      {finding.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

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
                      <span className="inline-flex items-center rounded-full bg-[#D0FB6B] px-3 py-1 text-xs font-medium text-[#0E0E0E] tabular-nums">
                        {rec.index}
                      </span>
                      <p className="mt-4 text-[15px] leading-[1.68] font-normal text-[#0E0E0E] tabular-nums dark:text-white">
                        {rec.detail}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-1.5 border-t border-black/[0.08] pt-3 text-[12px] font-medium text-[#6B6B6B] dark:border-white/[0.10] dark:text-[#9E9E9E]">
                      <CheckCircle2 size={14} className="text-[#0E0E0E] dark:text-[#D0FB6B]" />
                      <span>{ui.caseStudyActionable}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CONDITIONAL STRUCTURE B: NYC TRAFFIC (PAR & What–So What–Now What) */}
          {project.parFramework && (
            <section>
              <div className="mb-5">
                <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                  01 • Analytical Methodology
                </p>
                <h2 className="mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                  {ui.caseStudyParTitle}
                </h2>
                <p className="mt-1 text-sm font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
                  {ui.caseStudyParSub}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  {
                    badge: "PROBLEM",
                    title: ui.caseStudyParLabels.problemTitle,
                    text: project.parFramework.problem,
                  },
                  {
                    badge: "ACTION",
                    title: ui.caseStudyParLabels.actionTitle,
                    text: project.parFramework.action,
                  },
                  {
                    badge: "RESULT",
                    title: ui.caseStudyParLabels.resultTitle,
                    text: project.parFramework.result,
                  },
                ].map((block, i) => (
                  <div
                    key={block.badge}
                    className="flex flex-col justify-between rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] p-6 dark:border-white/[0.10] dark:bg-[#1A1A1A]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wider ${
                            i === 2
                              ? "bg-[#D0FB6B] text-[#0E0E0E]"
                              : "bg-white text-[#0E0E0E] dark:bg-[#242424] dark:text-white"
                          }`}
                        >
                          {block.badge}
                        </span>
                        <span className="text-xs text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                          0{i + 1}
                        </span>
                      </div>

                      <h3 className="mt-3.5 text-base font-medium tracking-[-0.015em] text-[#0E0E0E] dark:text-white">
                        {block.title}
                      </h3>

                      <p className="mt-2 text-[14.5px] leading-[1.68] font-normal text-[#6B6B6B] tabular-nums dark:text-[#9E9E9E]">
                        {block.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.whatSoWhatNowWhat &&
            project.whatSoWhatNowWhat.length > 0 && (
              <section>
                <div className="mb-5">
                  <p className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
                    02 • Strategic Decision Matrix
                  </p>
                  <h2 className="mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#0E0E0E] sm:text-2xl dark:text-white">
                    {ui.caseStudyWswTitle}
                  </h2>
                  <p className="mt-1 text-sm font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
                    {ui.caseStudyWswSub}
                  </p>
                </div>

                <div className="space-y-4">
                  {project.whatSoWhatNowWhat.map((item) => (
                    <div
                      key={item.title}
                      className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#F3F3F3] dark:border-white/[0.10] dark:bg-[#1A1A1A]"
                    >
                      <div className="border-b border-black/[0.08] bg-[#EAEAEA] px-6 py-3.5 dark:border-white/[0.10] dark:bg-[#242424]">
                        <h3 className="text-base font-medium tracking-[-0.015em] text-[#0E0E0E] dark:text-white">
                          {item.title}
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 divide-y divide-black/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-white/[0.10]">
                        <div className="p-5">
                          <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#6B6B6B] uppercase dark:bg-[#242424] dark:text-[#9E9E9E]">
                            {ui.caseStudyWswTags.what}
                          </span>
                          <p className="mt-2.5 text-[14.5px] leading-[1.65] font-normal text-[#0E0E0E] tabular-nums dark:text-white">
                            {item.what}
                          </p>
                        </div>

                        <div className="p-5">
                          <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#6B6B6B] uppercase dark:bg-[#242424] dark:text-[#9E9E9E]">
                            {ui.caseStudyWswTags.soWhat}
                          </span>
                          <p className="mt-2.5 text-[14.5px] leading-[1.65] font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
                            {item.soWhat}
                          </p>
                        </div>

                        <div className="p-5">
                          <span className="inline-block rounded-full bg-[#D0FB6B] px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#0E0E0E] uppercase">
                            {ui.caseStudyWswTags.nowWhat}
                          </span>
                          <p className="mt-2.5 text-[14.5px] leading-[1.65] font-medium text-[#0E0E0E] dark:text-white">
                            {item.nowWhat}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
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
