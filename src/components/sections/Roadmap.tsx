"use client";

import { useRef } from "react";
import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { Compass, Flag, UsersRound, type LucideIcon } from "lucide-react";
import type { Milestone } from "@/content/company";
import { cn } from "@/lib/cn";

const icons: Record<Milestone["icon"], LucideIcon> = {
  start: Flag,
  team: UsersRound,
  plan: Compass,
};

type Props = {
  milestones: Milestone[];
  /** "alternate" zig-zags either side of a centre line on large screens. */
  layout?: "stacked" | "alternate";
  className?: string;
};

/** Vertical roadmap whose line fills as it scrolls through the viewport. */
export function Roadmap({ milestones, layout = "stacked", className }: Props) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const alternate = layout === "alternate";

  return (
    // overflow-x-clip hides cards while they slide in; the padding keeps the nodes' ring inside the clip.
    <ol ref={ref} className={cn("relative overflow-x-clip px-1.5 py-1", className)}>
      {/* Track and animated fill. Mobile/stacked: left edge. Alternate: centred on lg. */}
      <span
        aria-hidden
        className={cn(
          "absolute top-3 bottom-3 left-[33px] w-0.5 bg-line",
          alternate && "lg:left-1/2 lg:-translate-x-1/2",
        )}
      />
      <m.span
        aria-hidden
        style={{ scaleY: progress }}
        className={cn(
          "absolute top-3 bottom-3 left-[33px] w-0.5 origin-top bg-forest",
          alternate && "lg:left-1/2 lg:-translate-x-1/2",
        )}
      />

      {milestones.map((item, i) => {
        const Icon = icons[item.icon];
        const right = alternate && i % 2 === 1;
        return (
          <li
            key={item.title}
            className={cn(
              "group relative grid grid-cols-[56px_1fr] gap-4 pb-6 last:pb-0 sm:gap-7 sm:pb-10",
              alternate && "lg:grid-cols-[1fr_56px_1fr] lg:gap-10 lg:pb-14",
            )}
          >
            <m.span
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative z-10 grid size-14 place-items-center rounded-full border-4 border-canvas bg-forest text-white shadow-[0_0_0_2px_var(--color-forest)] transition-colors duration-500 group-hover:bg-ink",
                alternate && "lg:col-start-2 lg:row-start-1",
              )}
            >
              <Icon aria-hidden className="size-6" strokeWidth={1.8} />
            </m.span>
            <m.div
              initial={{ opacity: 0, x: right ? 24 : alternate ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "rounded-(--radius-lg) border border-line bg-surface p-6 transition-[border-color,box-shadow,transform] duration-500 group-hover:-translate-y-1 group-hover:border-forest group-hover:shadow-[0_18px_36px_-26px_rgba(20,45,59,0.5)] sm:p-7",
                alternate && (right ? "lg:col-start-3 lg:row-start-1" : "lg:col-start-1 lg:row-start-1 lg:text-right"),
              )}
            >
              <h3 className="text-h4 text-ink sm:text-xl">{item.title}</h3>
              <p className="mt-2.5 text-muted">{item.body}</p>
            </m.div>
          </li>
        );
      })}
    </ol>
  );
}
