"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CaseStudyCodeBlockProps {
  label: string;
  language: string;
  code: string;
}

export function CaseStudyCodeBlock({
  label,
  language,
  code,
}: CaseStudyCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#0E0E0E] text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-2.5 text-xs text-white/75">
          <Terminal size={14} className="text-[#D0FB6B]" />
          <span>{label}</span>
          <span className="rounded-full bg-white/8 px-2 py-0.5 text-[10px] text-white/55">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-white/80 transition-colors hover:border-[#D0FB6B] hover:text-[#D0FB6B]"
        >
          {copied ? (
            <>
              <Check size={12} className="text-[#D0FB6B]" />
              <span className="text-[#D0FB6B]">Disalin</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Salin Kode</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-5 text-xs leading-[1.7] text-white/85 sm:p-6 sm:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
