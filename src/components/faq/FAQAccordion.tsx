"use client";

import { useId, useState } from "react";
import * as m from "motion/react-m";
import { Plus } from "lucide-react";
import type { Faq } from "@/content/faqs";
import { DraftBadge } from "@/components/ui/DraftBadge";
import { cn } from "@/lib/cn";

function Item({ faq, open, onToggle }: { faq: Faq; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-b border-line">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex w-full items-start justify-between gap-6 py-6 text-left"
        >
          <span className="text-h4 sm:text-[1.1875rem] text-ink transition-colors group-hover:text-forest">
            {faq.question}
          </span>
          <span
            aria-hidden
            className={cn(
              "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-500",
              open ? "rotate-45 border-forest bg-forest text-white" : "border-line text-forest group-hover:border-forest",
            )}
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      <m.div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!open}
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <div className="max-w-2xl pr-12 pb-7 text-muted">
          {faq.status === "draft" && <DraftBadge className="mb-3" />}
          <p>{faq.answer}</p>
        </div>
      </m.div>
    </li>
  );
}

export function FAQAccordion({ faqs, defaultOpen = 0, className }: { faqs: Faq[]; defaultOpen?: number | null; className?: string }) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen === null ? null : (faqs[defaultOpen]?.id ?? null));
  return (
    <ul className={cn("border-t border-line", className)}>
      {faqs.map((faq) => (
        <Item
          key={faq.id}
          faq={faq}
          open={openId === faq.id}
          onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
        />
      ))}
    </ul>
  );
}
