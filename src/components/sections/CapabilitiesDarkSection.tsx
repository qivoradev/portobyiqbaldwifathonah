"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { getPortfolioData } from "@/data/portfolio";
import { GooeyPillButton } from "@/components/ui/GooeyPillButton";
import { useLanguage } from "@/components/providers/LanguageProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CapabilitiesDarkSection() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const { capabilitiesSection, capabilities } = getPortfolioData(lang);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(
    capabilities[0]?.id ?? null
  );

  return (
    <section
      id="keahlian"
      className="w-full bg-[#0E0E0E] py-20 text-white transition-colors duration-500 lg:py-36 dark:border-y dark:border-white/10 dark:bg-[#1A1A1A]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Top Editorial 3-Part Header */}
        <div className="grid grid-cols-1 gap-8 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-3"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/65 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D0FB6B]" />
              <span>{capabilitiesSection.eyebrow}</span>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
            className="lg:col-span-6"
          >
            <h2 className="editorial-indent text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.08] font-normal tracking-[-0.03em] text-white">
              {capabilitiesSection.headline}
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="flex flex-col items-start justify-between gap-6 lg:col-span-3"
          >
            <p className="text-sm leading-relaxed font-normal text-[#9E9E9E]">
              {capabilitiesSection.description}
            </p>
            <GooeyPillButton
              label={capabilitiesSection.ctaLabel}
              href={capabilitiesSection.ctaHref}
              variant="accent"
            />
          </motion.div>
        </div>

        {/* 4 Pure Editorial Light-Weight Typographic Rows */}
        <div
          className="border-t border-white/10"
          onMouseLeave={() => setHoveredId(null)}
        >
          {capabilities.map((cap, idx) => {
            const isHovered = hoveredId === cap.id;
            const isDimmed = hoveredId !== null && !isHovered;
            const isMobileOpen = mobileOpenId === cap.id;

            return (
              <motion.div
                key={cap.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE }}
                onMouseEnter={() => setHoveredId(cap.id)}
                className="border-b border-white/10"
              >
                {/* DESKTOP INTERACTIVE ROW (md+) */}
                <div
                  tabIndex={0}
                  onFocus={() => setHoveredId(cap.id)}
                  onBlur={() => setHoveredId(null)}
                  className="hidden cursor-default items-center justify-between gap-8 py-8 outline-none md:flex lg:py-11"
                >
                  <div className="flex min-w-0 items-baseline">
                    <span
                      className={`mr-7 text-xs font-medium tabular-nums transition-colors duration-300 ${
                        isHovered ? "text-[#D0FB6B]" : "text-white/35"
                      }`}
                    >
                      {cap.index}
                    </span>

                    <h3
                      className={`text-[clamp(2rem,4.1vw,4.1rem)] leading-[1.06] font-normal tracking-[-0.03em] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isHovered
                          ? "translate-x-2 text-white"
                          : isDimmed
                            ? "translate-x-0 text-white/20"
                            : "translate-x-0 text-white/30"
                      }`}
                    >
                      {cap.title}
                    </h3>
                  </div>

                  <div className="flex max-w-[380px] shrink-0 flex-col items-end text-right">
                    <p
                      className={`text-sm leading-relaxed font-normal transition-colors duration-300 ${
                        isHovered ? "text-white/85" : "text-white/45"
                      }`}
                    >
                      {cap.shortDesc}
                    </p>
                    <div
                      className={`mt-3 flex flex-wrap justify-end gap-1.5 transition-opacity duration-300 ${
                        isHovered ? "opacity-100" : "opacity-55"
                      }`}
                    >
                      {cap.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white/[0.08] px-3 py-1 text-[11px] font-normal text-white/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* MOBILE TAP ACCORDION (< md) */}
                <div className="md:hidden">
                  <button
                    type="button"
                    aria-expanded={isMobileOpen}
                    onClick={() =>
                      setMobileOpenId((prev) =>
                        prev === cap.id ? null : cap.id
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left"
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          isMobileOpen ? "text-[#D0FB6B]" : "text-white/35"
                        }`}
                      >
                        {cap.index}
                      </span>
                      <span
                        className={`text-2xl font-normal tracking-[-0.025em] transition-colors ${
                          isMobileOpen ? "text-white" : "text-white/45"
                        }`}
                      >
                        {cap.title}
                      </span>
                    </div>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isMobileOpen
                          ? "border-[#D0FB6B] bg-[#D0FB6B] text-[#0E0E0E]"
                          : "border-white/20 text-white/60"
                      }`}
                    >
                      {isMobileOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isMobileOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3.5 pb-6 pl-7">
                          <p className="text-sm leading-relaxed text-white/75">
                            {cap.shortDesc}
                          </p>
                          <div className="flex flex-wrap items-center gap-2">
                            {cap.deliverables.map((item) => (
                              <span
                                key={item}
                                className="rounded-full bg-white/[0.08] px-3 py-1 text-[11px] text-white/85"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
