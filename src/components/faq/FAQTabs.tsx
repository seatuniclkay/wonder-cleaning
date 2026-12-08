"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Faq } from "@/content/faqs";
import { cn } from "@/lib/cn";
import { FAQAccordion } from "./FAQAccordion";

type Group = { category: Faq["category"]; items: Faq[] };

/** One tab per FAQ category; the selected category's questions show as an accordion. */
export function FAQTabs({ groups }: { groups: Group[] }) {
  const id = useId();
  const [active, setActive] = useState(() => Math.max(0, groups.findIndex((group) => group.category === "Booking")));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs, as in a standard tab list.
  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + groups.length) % groups.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="FAQ topics" onKeyDown={onKeyDown} className="flex flex-wrap gap-2 max-lg:justify-center">
        {groups.map((g, i) => (
          <button
            key={g.category}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors",
              i === active
                ? "border-forest bg-forest text-white"
                : "border-line-strong bg-surface text-ink-soft hover:border-forest hover:text-forest",
            )}
          >
            {g.category}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="mt-8">
        {/* Keyed so each tab opens with its first question expanded. */}
        <FAQAccordion key={active} faqs={groups[active].items} />
      </div>
    </div>
  );
}
