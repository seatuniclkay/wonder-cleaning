"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

const revealTiming = { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const };

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  as?: "div" | "li" | "section" | "figure";
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  as = "div",
}: Props) {
  const Tag = m[as];
  return (
    <Tag
      data-reveal
      className={className}
      initial={{ opacity: 0.65, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ ...revealTiming, delay }}
    >
      {children}
    </Tag>
  );
}

/** Image wrapper that unmasks upward as it enters the viewport. */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: Omit<Props, "y" | "as">) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ clipPath: "inset(12% 0% 0% 0%)", opacity: 1 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ ...revealTiming, delay }}
    >
      {children}
    </m.div>
  );
}

