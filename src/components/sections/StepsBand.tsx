"use client";

import * as m from "motion/react-m";
import { BrushCleaning, CalendarClock, MessagesSquare, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Accent = "teal" | "emerald" | "green";

const steps: { title: string; body: string; icon: LucideIcon; accent: Accent }[] = [
  {
    title: "Get in Touch",
    body: "Tell us about your cleaning needs, property and preferred schedule to receive a free, no-obligation quote.",
    icon: MessagesSquare,
    accent: "teal",
  },
  {
    title: "Book Your Cleaning",
    body: "Once you're happy with the quote, we'll arrange a convenient date and time for your cleaning service.",
    icon: CalendarClock,
    accent: "emerald",
  },
  {
    title: "Enjoy a Cleaner Space",
    body: "Our team carries out the agreed cleaning tasks with care and attention to detail.",
    icon: BrushCleaning,
    accent: "green",
  },
];

/**
 * Accent colours are local to this section: three greens (brand teal, emerald, logo green).
 * Label colours use darker shades so small text stays readable on white.
 */
const accents: Record<Accent, { badge: string; glow: string; halo: string; label: string; bar: string }> = {
  teal: {
    badge: "from-[#2fc7bf] to-[#167c79]",
    glow: "shadow-[0_14px_30px_-10px_rgba(22,124,121,0.7)] group-hover:shadow-[0_20px_40px_-8px_rgba(22,124,121,0.85)]",
    halo: "bg-[#21a6a1]/12",
    label: "text-forest",
    bar: "bg-[#21a6a1]",
  },
  emerald: {
    badge: "from-[#34d399] to-[#059669]",
    glow: "shadow-[0_14px_30px_-10px_rgba(5,150,105,0.7)] group-hover:shadow-[0_20px_40px_-8px_rgba(5,150,105,0.85)]",
    halo: "bg-[#10b981]/12",
    label: "text-[#047857]",
    bar: "bg-[#10b981]",
  },
  green: {
    badge: "from-[#4cc97a] to-[#0b6b3a]",
    glow: "shadow-[0_14px_30px_-10px_rgba(11,107,58,0.7)] group-hover:shadow-[0_20px_40px_-8px_rgba(11,107,58,0.85)]",
    halo: "bg-[#06ae5a]/12",
    label: "text-[#0b6b3a]",
    bar: "bg-[#06ae5a]",
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Dashed curved arrow linking one card to the next; draws itself left to right. */
function Connector({ delay }: { delay: number }) {
  return (
    <m.svg
      aria-hidden
      viewBox="0 0 120 44"
      fill="none"
      variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)" } }}
      transition={{ duration: 1.1, ease: "easeInOut", delay }}
      className="absolute top-6 -right-4 z-10 hidden w-28 translate-x-1/2 text-ink/45 md:block lg:-right-5 lg:w-32"
    >
      <path d="M6 34 Q60 -8 108 28" stroke="currentColor" strokeWidth="2" strokeDasharray="6 7" strokeLinecap="round" />
      <path d="M100 18 L110 30 L96 32" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </m.svg>
  );
}

/** Three step cards: icon badge on a halo, coloured step label, title and text. */
export function StepsBand({ className }: { className?: string }) {
  return (
    // Extra top room from md up, where each card's icon sits 3.5rem above the card.
    <section aria-label="Our approach" className={cn("section-y md:pt-[calc(var(--spacing-section)+2rem)]", className)}>
      <div className="container-site">
        <m.ol
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ staggerChildren: 0.22 }}
          className="grid gap-4 sm:gap-6 md:grid-cols-3 md:gap-8 md:pt-14 lg:gap-10"
        >
          {steps.map(({ title, body, icon: Icon, accent }, i) => {
            const a = accents[accent];
            return (
              <m.li
                key={title}
                variants={{ hidden: { opacity: 0, y: 60 }, shown: { opacity: 1, y: 0 } }}
                transition={{ duration: 1.2, ease }}
                className="group relative h-full"
              >
                {i < steps.length - 1 && <Connector delay={0.9 + i * 0.3} />}
                <div className="relative flex h-full flex-col rounded-2xl border border-line/70 bg-surface p-5 shadow-[0_22px_50px_-30px_rgba(20,45,59,0.35)] transition-[transform,box-shadow,border-color] duration-700 ease-(--ease-out-soft) group-hover:-translate-y-2 group-hover:border-line group-hover:shadow-[0_32px_60px_-30px_rgba(20,45,59,0.45)] sm:p-8 md:pt-20">
                  <div className="flex items-center gap-5 md:block">
                    {/* Positioning wrapper; motion transforms live on the inner layers. */}
                    <div className="relative shrink-0 md:absolute md:-top-14 md:left-1/2 md:-translate-x-1/2">
                      <span
                        aria-hidden
                        className={cn(
                          "absolute -inset-3 rounded-full transition-transform duration-700 group-hover:scale-110 md:-inset-4",
                          a.halo,
                        )}
                      />
                      <m.div
                        variants={{ hidden: { scale: 0.3, rotate: -40, opacity: 0 }, shown: { scale: 1, rotate: 0, opacity: 1 } }}
                        transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.35 }}
                      >
                        <m.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
                          className="[perspective:700px]"
                        >
                          <span
                            className={cn(
                              "relative grid size-16 place-items-center rounded-full bg-linear-to-br text-white transition-[transform,box-shadow] duration-[1200ms] ease-in-out [transform-style:preserve-3d] group-hover:[transform:rotateY(360deg)] md:size-24",
                              a.badge,
                              a.glow,
                            )}
                          >
                            <Icon aria-hidden className="size-7 md:size-10" strokeWidth={1.8} />
                          </span>
                        </m.div>
                      </m.div>
                    </div>
                    <div>
                      <p className={cn("text-label tracking-[0.22em]", a.label)}>
                        Step {String(i + 1).padStart(2, "0")}
                      </p>
                      <m.span
                        aria-hidden
                        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
                        transition={{ duration: 0.9, ease, delay: 0.6 }}
                        className={cn(
                          "mt-3 block h-1 w-8 origin-left rounded-full transition-[width] duration-700 group-hover:w-14",
                          a.bar,
                        )}
                      />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-ink lg:text-2xl">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{body}</p>
                </div>
              </m.li>
            );
          })}
        </m.ol>
      </div>
    </section>
  );
}
