"use client";

import { useRef, type ReactNode } from "react";
import { useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useReducedMotionPreference } from "./useReducedMotionPreference";

/**
 * Rises into place as it scrolls into view: starts `distance` px lower and settles at 0
 * once its top reaches ~55% of the viewport. Scroll-linked, so it tracks the user's scroll.
 */
export function ScrollRise({ children, distance = 110, className }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 55%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const y = useTransform(smooth, [0, 1], [distance, 0]);
  const opacity = useTransform(smooth, [0, 0.6], [0.4, 1]);

  return (
    <m.div ref={ref} style={reduced ? undefined : { y, opacity }} className={className}>
      {children}
    </m.div>
  );
}
