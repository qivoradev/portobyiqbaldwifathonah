"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useCustomCursor } from "@/components/providers/CursorProvider";

export function CustomCursor() {
  const { active } = useCustomCursor();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const springX = useSpring(mouseX, { stiffness: 380, damping: 28, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 380, damping: 28, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX - 39);
      mouseY.set(e.clientY - 39);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      initial={false}
      animate={{
        scale: active ? 1 : 0,
        opacity: active ? 1 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 360,
        damping: 26,
      }}
      className="pointer-events-none fixed top-0 left-0 z-50 flex h-[78px] w-[78px] items-center justify-center rounded-full bg-[#D0FB6B] text-[#0E0E0E] shadow-[0_14px_36px_rgba(0,0,0,0.22)]"
    >
      <ArrowUpRight className="h-6 w-6" strokeWidth={1.5} />
    </motion.div>
  );
}
