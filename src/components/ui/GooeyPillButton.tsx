"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLenisScroll } from "@/components/providers/LenisProvider";

export type GooeyPillVariant = "accent" | "obsidian" | "surface";
export type GooeyPillArrow = "up-right" | "right" | "down-right";

interface GooeyPillButtonProps {
  label: string;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  variant?: GooeyPillVariant;
  arrow?: GooeyPillArrow;
  download?: boolean | string;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

const VARIANT_STYLES: Record<
  GooeyPillVariant,
  { surface: string; bridgeText: string }
> = {
  accent: {
    surface: "bg-[#D0FB6B] text-[#0E0E0E]",
    bridgeText: "text-[#D0FB6B]",
  },
  obsidian: {
    surface: "bg-[var(--ink-primary)] text-[var(--bg-canvas)]",
    bridgeText: "text-[var(--ink-primary)]",
  },
  surface: {
    surface: "bg-[var(--bg-surface)] text-[var(--ink-primary)]",
    bridgeText: "text-[var(--bg-surface)]",
  },
};

export function GooeyPillButton({
  label,
  href,
  onClick,
  variant = "accent",
  arrow = "up-right",
  download,
  external,
  className = "",
  ariaLabel,
}: GooeyPillButtonProps) {
  const [hovered, setHovered] = useState(false);
  const pathname = usePathname();
  const { scrollToTarget } = useLenisScroll();
  const styles = VARIANT_STYLES[variant];

  const Icon =
    arrow === "right"
      ? ArrowRight
      : arrow === "down-right"
        ? ArrowDownRight
        : ArrowUpRight;

  const swapOut =
    arrow === "right"
      ? { x: 26, y: 0 }
      : arrow === "down-right"
        ? { x: 22, y: 22 }
        : { x: 22, y: -22 };

  const swapIn =
    arrow === "right"
      ? { x: -26, y: 0 }
      : arrow === "down-right"
        ? { x: -22, y: -22 }
        : { x: -22, y: 22 };

  const content: ReactNode = (
    <>
      <span
        className={`relative z-10 inline-flex h-[44px] items-center justify-center rounded-full px-5 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-300 ${styles.surface}`}
      >
        {label}
      </span>

      <motion.span
        aria-hidden="true"
        animate={{
          scaleX: hovered ? 0.55 : 1,
          opacity: hovered ? 0 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 26,
        }}
        className={`pointer-events-none relative z-0 -mx-[8px] flex h-[44px] w-[28px] shrink-0 origin-left items-center justify-center transition-colors duration-300 ${styles.bridgeText}`}
      >
        <svg
          width="28"
          height="44"
          viewBox="0 0 28 44"
          fill="currentColor"
          className="block h-[44px] w-[28px]"
        >
          <path d="M 0 5.2 C 8 13.5, 20 13.5, 28 5.2 L 28 38.8 C 20 30.5, 8 30.5, 0 38.8 Z" />
        </svg>
      </motion.span>

      <motion.span
        aria-hidden="true"
        animate={{
          x: hovered ? 5 : 0,
          scale: hovered ? 1.04 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 24,
        }}
        className={`relative z-10 inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${styles.surface}`}
      >
        <motion.span
          animate={hovered ? swapOut : { x: 0, y: 0 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center"
        >
          <Icon size={17} strokeWidth={1.9} />
        </motion.span>
        <motion.span
          initial={swapIn}
          animate={hovered ? { x: 0, y: 0 } : swapIn}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inline-flex items-center justify-center"
        >
          <Icon size={17} strokeWidth={1.9} />
        </motion.span>
      </motion.span>
    </>
  );

  const sharedProps = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
    "aria-label": ariaLabel ?? label,
    className: `inline-flex items-center select-none cursor-pointer rounded-full ${className}`,
  };

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (!href) return;
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      scrollToTarget(href.slice(1));
    } else if (href.startsWith("#")) {
      e.preventDefault();
      scrollToTarget(href);
    }
  };

  if (href) {
    if (
      download ||
      external ||
      href.startsWith("mailto:") ||
      href.startsWith("http")
    ) {
      return (
        <a
          href={href}
          download={download}
          target={external || href.startsWith("http") ? "_blank" : undefined}
          rel={
            external || href.startsWith("http")
              ? "noopener noreferrer"
              : undefined
          }
          onClick={onClick}
          {...sharedProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} onClick={handleAnchorClick} {...sharedProps}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} {...sharedProps}>
      {content}
    </button>
  );
}
