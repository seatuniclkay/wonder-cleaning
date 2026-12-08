"use client";

import { useState } from "react";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

const SHOW_AFTER = 400;
const ease = [0.22, 1, 0.36, 1] as const;

/** WhatsApp glyph (brand mark, not in Lucide). */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5c0-5.19 4.23-9.41 9.42-9.41a9.35 9.35 0 0 1 6.66 2.76 9.35 9.35 0 0 1 2.75 6.66c0 5.19-4.22 9.41-9.42 9.41m8.02-17.43A11.26 11.26 0 0 0 12.05.75C5.8.75.71 5.84.71 12.09c0 2 .52 3.95 1.52 5.66L.62 23.63l6.02-1.58a11.32 11.32 0 0 0 5.41 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.33-8.02" />
    </svg>
  );
}

/**
 * Floating actions in the bottom-right corner: a WhatsApp chat link with a rippling wave, and a
 * glass "back to top" button whose ring fills with scroll progress. Stacked in one fixed column so
 * the WhatsApp button glides down when back-to-top is hidden.
 */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > SHOW_AFTER));

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-center sm:right-6 sm:bottom-6">
      <a
        href={site.contact.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${site.name} on WhatsApp (opens in a new tab)`}
        className="group pointer-events-auto relative grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-12px_rgba(18,140,70,0.75)] transition-[transform,background-color] duration-500 hover:-translate-y-1 hover:bg-[#1ebe5b] sm:size-16"
      >
        {/* Two staggered round waves spreading out from the button. */}
        <span aria-hidden className="animate-wave absolute inset-0 -z-10 rounded-full bg-[#25d366]" />
        <span
          aria-hidden
          className="animate-wave absolute inset-0 -z-10 rounded-full bg-[#25d366] [--delay:1.2s]"
        />
        <WhatsAppIcon className="size-7 transition-transform duration-500 group-hover:scale-110 sm:size-8" />
      </a>

      <AnimatePresence initial={false}>
        {visible && (
          <m.div
            key="back-to-top"
            initial={{ height: 0, opacity: 0, scale: 0.6 }}
            animate={{ height: "auto", opacity: 1, scale: 1 }}
            exit={{ height: 0, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.5, ease }}
            className="pointer-events-auto pt-5 sm:pt-6"
          >
            <button
              type="button"
              onClick={toTop}
              aria-label="Back to top"
              className="group relative grid size-14 place-items-center rounded-full border border-white/60 bg-white/55 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_14px_34px_-14px_rgba(20,45,59,0.55)] ring-1 ring-ink/[0.07] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 hover:bg-forest hover:text-white sm:size-16"
            >
              {/* Progress ring: track + fill, starting at 12 o'clock. */}
              <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
                <circle cx="24" cy="24" r="21" fill="none" strokeWidth="2.5" className="stroke-ink/10" />
                <m.circle
                  cx="24"
                  cy="24"
                  r="21"
                  fill="none"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ pathLength: scrollYProgress }}
                  className="stroke-leaf transition-colors duration-500 group-hover:stroke-mint"
                />
              </svg>
              <ArrowUp
                aria-hidden
                className="size-5 transition-transform duration-500 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
              />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
