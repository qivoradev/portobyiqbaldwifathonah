"use client";

import { GooeyPillButton } from "@/components/ui/GooeyPillButton";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getPortfolioData } from "@/data/portfolio";

export default function NotFound() {
  const { lang } = useLanguage();
  const { ui } = getPortfolioData(lang);

  return (
    <main className="mx-auto flex min-h-[80dvh] max-w-[1440px] flex-col items-start justify-center px-4 pt-28 pb-20 sm:px-8 lg:px-12">
      <span className="text-xs font-medium tracking-wider text-[#6B6B6B] uppercase dark:text-[#9E9E9E]">
        • ERROR 404
      </span>
      <h1 className="mt-4 text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-normal tracking-[-0.03em] text-[#0E0E0E] dark:text-white">
        {ui.notFoundTitle}
      </h1>
      <p className="mt-4 max-w-[460px] text-base leading-relaxed font-normal text-[#6B6B6B] dark:text-[#9E9E9E]">
        {ui.notFoundDesc}
      </p>
      <div className="mt-8">
        <GooeyPillButton label={ui.notFoundCta} href="/" variant="accent" />
      </div>
    </main>
  );
}
