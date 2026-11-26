"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, ZoomIn } from "lucide-react";

type CursorVariant = "arrow" | "zoom" | null;

export function CustomCursor() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>(null);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const springX = useSpring(mouseX, { stiffness: 380, damping: 28, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 380, damping: 28, mass: 0.35 });

  // Reset cursor cleanly on every Next.js route transition
  useEffect(() => {
    setVariant(null);
  }, [pathname]);

  useEffect(() => {
    const hoverFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const canEnable = hoverFine.matches && !reducedMotion.matches;
      setEnabled(canEnable);
      if (!canEnable) setVariant(null);
    };

    update();
    hoverFine.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      hoverFine.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return null;
      const el = target.closest("[data-cursor]");
      const attr = el?.getAttribute("data-cursor");
      if (attr === "arrow" || attr === "zoom") return attr;
      return null;
    };

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX - 39);
      mouseY.set(e.clientY - 39);
      const next = resolveVariant(e.target);
      setVariant((prev) => (prev === next ? prev : next));
    };

    const handlePointerDown = () => {
      setVariant(null);
    };

    const handleLeaveWindow = () => {
      setVariant(null);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("blur", handleLeaveWindow);
    document.addEventListener("mouseleave", handleLeaveWindow);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("blur", handleLeaveWindow);
      document.removeEventListener("mouseleave", handleLeaveWindow);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isVisible = variant !== null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      initial={false}
      animate={{
        scale: isVisible ? 1 : 0,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 360,
        damping: 26,
      }}
      className="pointer-events-none fixed top-0 left-0 z-50 flex h-[78px] w-[78px] items-center justify-center rounded-full bg-[#D0FB6B] text-[#0E0E0E] shadow-[0_14px_36px_rgba(0,0,0,0.22)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {variant === "zoom" ? (
          <motion.span
            key="zoom"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center"
          >
            <ZoomIn className="h-6 w-6" strokeWidth={1.6} />
          </motion.span>
        ) : (
          <motion.span
            key="arrow"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center"
          >
            <ArrowUpRight className="h-6 w-6" strokeWidth={1.5} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
