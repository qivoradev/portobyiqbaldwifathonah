"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { getPortfolioData } from "@/data/portfolio";
import { GooeyPillButton } from "@/components/ui/GooeyPillButton";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("beranda");
  const pathname = usePathname();
  const { scrollToTarget } = useLenisScroll();
  const { theme, mounted, toggleTheme } = useTheme();
  const { lang, setLang, toggleLang } = useLanguage();

  const data = getPortfolioData(lang);
  const projectCount = String(data.projects.length).padStart(2, "0");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    if (pathname.startsWith("/projects")) {
      setActiveId("project");
      return;
    }

    const sectionIds = ["beranda", "project", "tentang", "kontak"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    setMobileOpen(false);
    setActiveId(id);
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      scrollToTarget(href.slice(1));
    }
  };

  const langButtonLabel =
    lang === "id"
      ? "Switch language to English (EN)"
      : "Ganti bahasa ke Indonesia (ID)";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8 lg:px-12">
        <div
          className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "h-[68px] max-w-[1040px] rounded-full border border-black/[0.08] bg-white/75 px-5 shadow-[0_12px_40px_rgba(0,0,0,0.06)] backdrop-blur-2xl md:h-[74px] md:px-7 dark:border-white/[0.10] dark:bg-[#141414]/80 dark:shadow-[0_16px_48px_rgba(0,0,0,0.45)]"
              : "h-[68px] max-w-[1440px] rounded-full border border-transparent bg-transparent px-1 md:h-[74px]"
          }`}
        >
          {/* Left: Brand Monogram */}
          <Link
            href="/"
            onClick={() => setActiveId("beranda")}
            className="inline-flex shrink-0 items-center rounded-full px-1 py-1 text-[22px] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-[#0E0E0E] transition-opacity hover:opacity-75 md:text-[24px] dark:text-white"
          >
            {data.brand.monogram}
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label={lang === "id" ? "Navigasi Utama" : "Main Navigation"}
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            {data.navigation.map((item) => {
              const isActive = activeId === item.id;
              const badgeText =
                item.id === "project" ? projectCount : item.badge;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className={`relative py-1 text-[15px] font-normal tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "text-[#0E0E0E] underline decoration-1 underline-offset-[6px] dark:text-white"
                      : "text-[#6B6B6B] hover:text-[#0E0E0E] dark:text-[#9E9E9E] dark:hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {badgeText && (
                    <span
                      aria-label={`${badgeText} ${item.label}`}
                      className="absolute -top-2.5 -right-4 rounded-full bg-[#D0FB6B] px-1.5 py-[1px] text-[10px] leading-tight font-medium text-[#0E0E0E] tabular-nums no-underline"
                    >
                      {badgeText}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Desktop Controls */}
          <div className="hidden shrink-0 items-center gap-2.5 md:flex">
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={langButtonLabel}
                title={langButtonLabel}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium tracking-wide text-[#0E0E0E]/80 transition-colors hover:bg-[#F3F3F3] dark:text-white/80 dark:hover:bg-white/[0.08]"
              >
                <Globe className="h-3.5 w-3.5 opacity-70" />
                <span>{lang.toUpperCase()}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to Light Mode"
                    : "Switch to Dark Mode"
                }
                title={theme === "dark" ? "Light Mode" : "Dark Mode"}
                className="relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-[#F3F3F3] text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white dark:hover:bg-[#242424]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mounted && theme === "dark" ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center justify-center"
                    >
                      <Sun size={16} strokeWidth={1.8} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center justify-center"
                    >
                      <Moon size={16} strokeWidth={1.8} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            <GooeyPillButton
              label={data.brand.cvLabel}
              href={data.brand.cvUrl}
              download="CV-Iqbal-Dwi-Fathonah-Data-Analyst.txt"
              variant="accent"
              className="whitespace-nowrap"
            />
          </div>

          {/* Mobile Controls (< 768px): ONLY Dark Mode + Hamburger */}
          <div className="flex shrink-0 items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-[#F3F3F3] text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white dark:hover:bg-[#242424]"
            >
              {mounted && theme === "dark" ? (
                <Sun size={16} strokeWidth={1.8} />
              ) : (
                <Moon size={16} strokeWidth={1.8} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-[#F3F3F3] text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white dark:hover:bg-[#242424]"
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-4 top-22 z-50 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.28)] md:hidden"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <span className="text-xs font-medium tracking-wide text-[var(--ink-secondary)] uppercase">
                  {data.ui.navMenuTitle}
                </span>
                <span className="text-xs text-[var(--ink-secondary)] tabular-nums">
                  {data.brand.role}
                </span>
              </div>

              <nav className="flex flex-col divide-y divide-[var(--border-subtle)]">
                {data.navigation.map((item) => {
                  const badgeText =
                    item.id === "project" ? projectCount : item.badge;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href, item.id)}
                      className="flex items-center justify-between py-4 text-xl font-normal tracking-[-0.02em] text-[var(--ink-primary)] transition-opacity hover:opacity-75"
                    >
                      <span>{item.label}</span>
                      {badgeText ? (
                        <span className="rounded-full bg-[#D0FB6B] px-2.5 py-0.5 text-xs font-medium text-[#0E0E0E] tabular-nums">
                          {badgeText}
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--ink-secondary)]">
                          ↗
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Language Switcher Row Inside Mobile Drawer */}
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <span className="text-[13px] text-[var(--ink-secondary)]">
                  {lang === "id" ? "Bahasa" : "Language"}
                </span>

                <div className="inline-flex items-center gap-1 rounded-full bg-[#F3F3F3] p-0.5 dark:bg-[#1A1A1A]">
                  <button
                    type="button"
                    onClick={() => setLang("id")}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                      lang === "id"
                        ? "bg-white text-[#0E0E0E] shadow-xs dark:bg-[#242424] dark:text-white"
                        : "text-[#6B6B6B] dark:text-[#9E9E9E]"
                    }`}
                  >
                    Indonesia
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                      lang === "en"
                        ? "bg-white text-[#0E0E0E] shadow-xs dark:bg-[#242424] dark:text-white"
                        : "text-[#6B6B6B] dark:text-[#9E9E9E]"
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                <GooeyPillButton
                  label={data.brand.cvLabel}
                  href={data.brand.cvUrl}
                  download="CV-Iqbal-Dwi-Fathonah-Data-Analyst.txt"
                  variant="accent"
                />
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-secondary)]">
                  <span className="h-2 w-2 rounded-full bg-[#D0FB6B]" />
                  {data.ui.navOpenToWork}
                </span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
