"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { getPortfolioData, type SocialLink } from "@/data/portfolio";
import { InvertedCorner } from "@/components/ui/InvertedCorner";
import { GooeyPillButton } from "@/components/ui/GooeyPillButton";
import { Magnetic } from "@/components/ui/Magnetic";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";

function SocialIcon({ type }: { type: SocialLink["icon"] }) {
  switch (type) {
    case "linkedin":
      return <Linkedin size={16} strokeWidth={1.9} />;
    case "github":
      return <Github size={16} strokeWidth={1.9} />;
    case "email":
      return <Mail size={16} strokeWidth={1.9} />;
    case "kaggle":
      return <span className="text-xs leading-none font-bold">K</span>;
  }
}

export function MonumentalFooter() {
  const [copied, setCopied] = useState(false);
  const pathname = usePathname();
  const { scrollToTop, scrollToTarget } = useLenisScroll();
  const { lang } = useLanguage();
  const { footer, brand, ui } = getPortfolioData(lang);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(footer.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      scrollToTarget(href.slice(1));
    }
  };

  return (
    <footer
      id="kontak"
      className="mx-auto max-w-[1440px] px-4 pt-6 pb-8 sm:px-8 lg:px-12 lg:pb-12"
    >
      {/* Obsidian Rounded Container with 2 Theme-Aware Zero-Bleed Concave Cutouts */}
      <div className="relative overflow-hidden rounded-[28px] bg-[#0E0E0E] text-white transition-colors duration-500 lg:rounded-[32px] dark:bg-[#1A1A1A]">
        {/* CUTOUT 1 (TOP-LEFT VERTICAL): 3 Electric Lime Social Circles with Subtle Magnetic Hover */}
        <div className="absolute -top-[2px] -left-[2px] z-20 flex flex-row gap-1.5 rounded-br-[22px] bg-[var(--bg-canvas)] pt-[2px] pr-2.5 pb-2.5 pl-[2px] transition-colors duration-500 sm:flex-col sm:gap-2.5 sm:rounded-br-[28px] sm:pr-3.5 sm:pb-3.5">
          {footer.socials.map((social) => (
            <Magnetic key={social.label} strength={5}>
              <a
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={social.label}
                title={social.label}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D0FB6B] text-[#0E0E0E] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:bg-[#0E0E0E] hover:text-[#D0FB6B] sm:h-11 sm:w-11 dark:hover:bg-white dark:hover:text-[#0E0E0E]"
              >
                <SocialIcon type={social.icon} />
              </a>
            </Magnetic>
          ))}

          <InvertedCorner
            corner="top-left"
            size={24}
            className="absolute top-0 left-full -ml-[1.5px] sm:h-7 sm:w-7"
          />
          <InvertedCorner
            corner="top-left"
            size={24}
            className="absolute top-full left-0 -mt-[1.5px] sm:h-7 sm:w-7"
          />
        </div>

        {/* CUTOUT 2 (TOP-RIGHT HORIZONTAL): Back-to-Top Notch with Subtle Magnetic Hover */}
        <div className="absolute -top-[2px] -right-[2px] z-20 rounded-bl-[22px] bg-[var(--bg-canvas)] pt-[2px] pr-[2px] pb-2.5 pl-2.5 transition-colors duration-500 sm:rounded-bl-[28px] sm:pb-3.5 sm:pl-3.5">
          <Magnetic strength={5}>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/[0.08] bg-[#F3F3F3] px-3 py-1.5 text-[11px] font-medium text-[#0E0E0E] transition-colors duration-300 hover:border-[#D0FB6B] hover:bg-[#D0FB6B] hover:text-[#0E0E0E] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white dark:hover:bg-[#D0FB6B] dark:hover:text-[#0E0E0E]"
            >
              <span className="hidden sm:inline">{footer.backToTopLabel}</span>
              <span className="sm:hidden">{ui.backToTopMobile}</span>
              <ArrowUp
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-3.5 sm:w-3.5"
              />
            </button>
          </Magnetic>

          <InvertedCorner
            corner="top-right"
            size={24}
            className="absolute top-0 right-full -mr-[1.5px] sm:h-7 sm:w-7"
          />
          <InvertedCorner
            corner="top-right"
            size={24}
            className="absolute top-full right-0 -mt-[1.5px] sm:h-7 sm:w-7"
          />
        </div>

        {/* Main Footer Content Grid */}
        <div className="px-6 pt-20 pb-12 sm:px-10 sm:pt-24 sm:pl-24 lg:px-14 lg:pt-24 lg:pl-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left: CTA Headline & Availability */}
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-white/55">
                <span className="h-2 w-2 rounded-full bg-[#D0FB6B]" />
                <span>{ui.footerOpenTag}</span>
              </div>

              <h2 className="mt-4 max-w-[360px] text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.08] font-normal tracking-[-0.03em] text-white">
                {footer.headline}
              </h2>

              <div className="mt-7">
                <GooeyPillButton
                  label={footer.ctaLabel}
                  href={`mailto:${footer.email}`}
                  variant="accent"
                />
              </div>

              <p className="mt-5 max-w-[340px] text-sm leading-relaxed font-normal text-[#9E9E9E]">
                {footer.availabilityNote}
              </p>
            </div>

            {/* Center: 2 Navigation Columns */}
            <div className="grid grid-cols-2 gap-6 lg:col-span-4">
              <div>
                <p className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                  {ui.footerNavHeading}
                </p>
                <ul className="mt-4 space-y-3">
                  {footer.navigationLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="text-sm font-normal text-white/75 transition-colors hover:text-[#D0FB6B]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                  {ui.footerExploreHeading}
                </p>
                <ul className="mt-4 space-y-3">
                  {footer.exploreLinks.map((item) => (
                    <li key={item.label} className="flex items-center gap-2">
                      <Link
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="text-sm font-normal text-white/75 transition-colors hover:text-[#D0FB6B]"
                      >
                        {item.label}
                      </Link>
                      {item.isNew && (
                        <span className="rounded-full bg-[#D0FB6B] px-2 py-0.5 text-[9px] font-semibold tracking-wider text-[#0E0E0E]">
                          NEW
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Direct Contact & 1-Click Copy Email */}
            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                {ui.footerContactHeading}
              </p>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-[15px] font-medium whitespace-nowrap text-white md:text-[16px]">
                    {footer.email}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-2.5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#D0FB6B] hover:text-[#D0FB6B]"
                  >
                    {copied ? (
                      <>
                        <Check size={13} className="text-[#D0FB6B]" />
                        <span className="text-[#D0FB6B]">{ui.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>{ui.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
                    <MapPin size={14} className="text-[#D0FB6B]" />
                    <span>{footer.location}</span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9E9E9E]">
                    {footer.relocationNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Wordmark & Clean Copyright Only */}
          <div className="mt-12 border-t border-white/10 pt-8 md:mt-16">
            <p
              aria-label={brand.wordmark}
              className="w-full text-left text-[clamp(2rem,5.8vw,4.75rem)] leading-[1.0] font-normal tracking-[-0.035em] text-white/90 select-none"
            >
              {brand.wordmark}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-[12px] text-white/45">
              <span>{footer.copyright}</span>
              <span className="hidden sm:inline">{footer.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Copy Confirmation Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0E0E0E] px-4 py-2.5 text-xs font-medium text-white shadow-[0_14px_40px_rgba(0,0,0,0.3)]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D0FB6B] text-[#0E0E0E]">
              <Check size={12} strokeWidth={2.5} />
            </span>
            <span>
              {ui.copiedToastPrefix}: {footer.email}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
