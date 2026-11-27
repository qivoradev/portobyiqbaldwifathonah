"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, X, ZoomIn, ZoomOut } from "lucide-react";

interface DashboardLightboxProps {
  src: string;
  title: string;
  category: string;
  tags: string[];
  zoomHintLabel?: string;
  liveDashboardUrl?: string;
  liveDashboardLabel?: string;
}

export function DashboardLightbox({
  src,
  title,
  category,
  tags,
  zoomHintLabel = "Perbesar Dashboard",
  liveDashboardUrl,
  liveDashboardLabel = "Buka Live Dashboard",
}: DashboardLightboxProps) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="mt-8 overflow-hidden rounded-[24px] border border-black/[0.06] bg-[#F3F3F3] dark:border-white/[0.08] dark:bg-[#161619]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] px-5 py-3.5 sm:px-6 dark:border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#0E0E0E] dark:text-white">
            <span className="h-2 w-2 rounded-full bg-[#0E0E0E] dark:bg-[#D0FB6B]" />
            <span>{title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {liveDashboardUrl && (
              <a
                href={liveDashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D0FB6B] px-3.5 py-1.5 text-xs font-medium text-[#0E0E0E] transition-transform duration-300 hover:scale-[1.02]"
              >
                <span>{liveDashboardLabel}</span>
                <ExternalLink size={13} />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                setOpen(true);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#242424] dark:text-white dark:hover:bg-[#2E2E2E]"
            >
              <ZoomIn size={13} />
              <span>{zoomHintLabel}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center px-4 py-6 sm:px-8 sm:py-10 md:px-12 md:py-12">
          <div
            data-cursor={open ? undefined : "zoom"}
            onClick={() => {
              setZoomed(false);
              setOpen(true);
            }}
            className="mx-auto w-full max-w-[820px] cursor-zoom-in overflow-hidden rounded-[14px] bg-white shadow-[0_16px_44px_rgba(0,0,0,0.10)] dark:shadow-[0_24px_56px_rgba(0,0,0,0.45)]"
          >
            <img
              src={src}
              alt={title}
              decoding="async"
              className="block h-auto max-h-[540px] w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-4 flex max-h-[92dvh] w-full max-w-[1160px] flex-col overflow-hidden rounded-[24px] border border-black/[0.08] bg-white text-[#0E0E0E] shadow-2xl dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] px-6 py-4 dark:border-white/[0.10]">
                <div>
                  <h3 className="text-sm font-medium sm:text-base">{title}</h3>
                  <p className="text-xs text-[#6B6B6B] dark:text-[#9E9E9E]">
                    {category} • {tags.join(" & ")}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomed((prev) => !prev)}
                    aria-label={zoomed ? "Zoom out" : "Zoom in"}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-transparent text-[#0E0E0E] transition-colors hover:bg-[#F3F3F3] dark:border-white/[0.10] dark:text-white dark:hover:bg-[#242424]"
                  >
                    {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  </button>

                  <a
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open in new tab"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-transparent text-[#0E0E0E] transition-colors hover:bg-[#F3F3F3] dark:border-white/[0.10] dark:text-white dark:hover:bg-[#242424]"
                  >
                    <ExternalLink size={16} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-transparent text-[#0E0E0E] transition-colors hover:bg-[#0E0E0E] hover:text-white dark:border-white/[0.10] dark:text-white dark:hover:bg-white dark:hover:text-[#0E0E0E]"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div
                className={`flex flex-1 items-center justify-center bg-[#F3F3F3] p-4 sm:p-6 md:p-8 dark:bg-[#0E0E0E] ${
                  zoomed ? "overflow-auto" : "overflow-hidden"
                }`}
              >
                <img
                  src={src}
                  alt={title}
                  decoding="async"
                  onClick={() => setZoomed((prev) => !prev)}
                  className={`h-auto max-h-[86vh] w-auto max-w-[92vw] rounded-[10px] bg-white object-contain shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    zoomed
                      ? "origin-center scale-[1.35] cursor-zoom-out"
                      : "scale-100 cursor-zoom-in"
                  }`}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
