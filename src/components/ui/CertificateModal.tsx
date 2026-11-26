"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { getPortfolioData, type CertificationItem } from "@/data/portfolio";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const { lang } = useLanguage();
  const { ui } = getPortfolioData(lang);

  useEffect(() => {
    setZoomed(false);
    setCopiedCode(false);
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [certificate, onClose]);

  const handleCopyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {certificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={certificate.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-4 flex max-h-[92dvh] w-full max-w-[860px] flex-col overflow-hidden rounded-[24px] border border-black/[0.08] bg-white text-[#0E0E0E] shadow-2xl dark:border-white/[0.10] dark:bg-[#1A1A1A] dark:text-white"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] px-6 py-4 dark:border-white/[0.10]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0E0E0E] text-white dark:bg-[#D0FB6B] dark:text-[#0E0E0E]">
                  <Award size={18} />
                </div>
                <div>
                  <h3 className="text-[16px] leading-snug font-medium tracking-[-0.015em] text-[#0E0E0E] dark:text-white">
                    {certificate.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6B6B6B] dark:text-[#9E9E9E]">
                    {certificate.issuer} • {certificate.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((prev) => !prev)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  title={zoomed ? "Zoom out" : "Zoom in"}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-transparent text-[#0E0E0E] transition-colors hover:bg-[#F3F3F3] dark:border-white/[0.10] dark:text-white dark:hover:bg-[#242424]"
                >
                  {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                </button>

                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open in new tab"
                  title="Open in new tab"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-transparent text-[#0E0E0E] transition-colors hover:bg-[#F3F3F3] dark:border-white/[0.10] dark:text-white dark:hover:bg-[#242424]"
                >
                  <ExternalLink size={16} />
                </a>

                <a
                  href={certificate.image}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0E0E0E] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#242424] dark:bg-[#D0FB6B] dark:text-[#0E0E0E] dark:hover:bg-[#dcfb8e]"
                >
                  <Download size={14} />
                  <span className="hidden sm:inline">{ui.downloadFile}</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-transparent text-[#0E0E0E] transition-colors hover:bg-[#0E0E0E] hover:text-white dark:border-white/[0.10] dark:text-white dark:hover:bg-white dark:hover:text-[#0E0E0E]"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Neutral Light Gray Certificate Preview Canvas */}
            <div
              className={`flex flex-1 items-center justify-center bg-[#F3F3F3] p-6 md:p-8 dark:bg-[#0E0E0E] ${
                zoomed ? "overflow-auto" : "overflow-hidden"
              }`}
            >
              <img
                src={certificate.image}
                alt={certificate.title}
                onClick={() => setZoomed((prev) => !prev)}
                className={`rounded-[10px] bg-white object-contain shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  zoomed
                    ? "max-h-[64vh] max-w-full origin-center scale-[1.55] cursor-zoom-out"
                    : "h-auto max-h-[64vh] w-auto max-w-full scale-100 cursor-zoom-in"
                }`}
              />
            </div>

            {/* Centered Verification Footer */}
            <div className="flex flex-wrap items-center justify-center gap-4 border-t border-black/[0.08] bg-white px-6 py-3.5 text-[13px] dark:border-white/[0.10] dark:bg-[#1A1A1A]">
              {certificate.verifyUrl && (
                <span className="text-[#6B6B6B] dark:text-[#9E9E9E]">
                  {ui.officialVerification}:{" "}
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0E0E0E] underline decoration-black/25 underline-offset-4 transition-colors hover:opacity-75 dark:text-white dark:decoration-white/25"
                  >
                    {certificate.verifyLabel ?? certificate.verifyUrl} ↗
                  </a>
                </span>
              )}

              {certificate.credentialCode && (
                <button
                  type="button"
                  onClick={() => handleCopyCode(certificate.credentialCode!)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/[0.08] bg-[#F3F3F3] px-3.5 py-1 text-xs font-medium text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#242424] dark:text-white dark:hover:bg-[#2E2E2E]"
                >
                  <span>
                    {ui.codePrefix}: {certificate.credentialCode}
                  </span>
                  {copiedCode ? (
                    <Check size={13} className="text-[#0E0E0E] dark:text-[#D0FB6B]" />
                  ) : (
                    <Copy size={12} className="text-[#6B6B6B] dark:text-[#9E9E9E]" />
                  )}
                </button>
              )}

              {certificate.registrationNumber && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopyCode(certificate.registrationNumber!)
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/[0.08] bg-[#F3F3F3] px-3.5 py-1 text-xs font-medium text-[#0E0E0E] transition-colors hover:bg-[#EAEAEA] dark:border-white/[0.10] dark:bg-[#242424] dark:text-white dark:hover:bg-[#2E2E2E]"
                >
                  <span>
                    {ui.regPrefix}: {certificate.registrationNumber}
                  </span>
                  {copiedCode ? (
                    <Check size={13} className="text-[#0E0E0E] dark:text-[#D0FB6B]" />
                  ) : (
                    <Copy size={12} className="text-[#6B6B6B] dark:text-[#9E9E9E]" />
                  )}
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
