"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface CountUpMetricProps {
  value: string;
  className?: string;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
  hasCommas: boolean;
  minDigits: number;
}

function parseMetricValue(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
  if (!match) return null;

  const [, prefix, numStr, suffix] = match;
  const cleanDigits = numStr.replace(/,/g, "");
  const target = Number.parseInt(cleanDigits, 10);
  if (Number.isNaN(target)) return null;

  const hasCommas = numStr.includes(",");
  const minDigits =
    !hasCommas && cleanDigits.startsWith("0") ? cleanDigits.length : 1;

  return { prefix, target, suffix, hasCommas, minDigits };
}

function formatMetricNumber(current: number, parsed: ParsedMetric): string {
  const rounded = Math.round(current);
  const formatted = parsed.hasCommas
    ? rounded.toLocaleString("en-US")
    : String(rounded).padStart(parsed.minDigits, "0");

  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}

export function CountUpMetric({ value, className = "" }: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseMetricValue(value);

    // If reduced motion or already animated once, sync immediately without resetting to 0
    if (!parsed || prefersReducedMotion || hasAnimatedRef.current) {
      setDisplay(value);
      return;
    }

    if (!isInView) return;

    hasAnimatedRef.current = true;
    const controls = animate(0, parsed.target, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(formatMetricNumber(latest, parsed));
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
