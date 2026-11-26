"use client";

import { useState } from "react";
import type { ToolIconKey } from "@/data/portfolio";

export function DashboardImage({
  src,
  alt,
  fallbackTitle,
  fallbackMeta,
  className = "",
}: {
  src: string;
  alt: string;
  fallbackTitle?: string;
  fallbackMeta?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#1A1A1A] p-6 text-center text-white ${className}`}
      >
        <span className="rounded-full bg-[#D0FB6B] px-3 py-1 text-[10px] font-medium text-[#0E0E0E]">
          DASHBOARD PREVIEW
        </span>
        <p className="mt-3 text-sm font-medium">{fallbackTitle ?? alt}</p>
        {fallbackMeta && (
          <p className="mt-1 text-[11px] text-[#9E9E9E]">{fallbackMeta}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`block h-full w-full object-contain ${className}`}
    />
  );
}

export function ToolBrandIcon({ icon }: { icon: ToolIconKey }) {
  const cls = "h-5 w-5 shrink-0 text-[var(--ink-primary)]";

  switch (icon) {
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <ellipse
            cx="12"
            cy="6"
            rx="7"
            ry="3"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        </svg>
      );
    case "excel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect
            x="3.5"
            y="4"
            width="17"
            height="16"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M9.5 4v16M3.5 10h17M3.5 15h17"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "looker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle
            cx="14.5"
            cy="9.5"
            r="4.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle
            cx="8"
            cy="15.5"
            r="3"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="15.5" cy="18" r="1.75" fill="currentColor" />
        </svg>
      );
    case "dbeaver":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M6 7.5A6 6 0 0 1 18 7.5v8A4.5 4.5 0 0 1 13.5 20h-3A4.5 4.5 0 0 1 6 15.5v-8Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="9.5" cy="10.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="10.5" r="1" fill="currentColor" />
          <path
            d="M10 15h4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
