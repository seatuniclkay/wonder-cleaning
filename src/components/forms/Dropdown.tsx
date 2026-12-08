"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export type DropdownOption = { value: string; label: string };

type Props = {
  id: string;
  /** Id of the visible label element. */
  labelledBy: string;
  options: DropdownOption[];
  value: string | undefined;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
};

/**
 * Custom select following the WAI-ARIA "select-only combobox" pattern: focus stays on the
 * trigger, the highlighted option is exposed via aria-activedescendant.
 */
export function Dropdown({ id, labelledBy, options, value, onChange, onBlur, placeholder = "Select…", invalid, describedBy }: Props) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: "", timer: 0 });
  const [open, setOpen] = useState(false);
  const selectedIndex = options.findIndex((o) => o.value === value);
  const [active, setActive] = useState(Math.max(selectedIndex, 0));
  const selected = options[selectedIndex];
  const optionId = (i: number) => `${listId}-opt-${i}`;

  const openList = () => {
    setActive(Math.max(selectedIndex, 0));
    setOpen(true);
  };
  const choose = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  // Close when clicking or tapping outside.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the highlighted option scrolled into view.
  useEffect(() => {
    if (open) listRef.current?.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: "nearest" });
  });

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    const move = (i: number) => {
      e.preventDefault();
      if (!open) setOpen(true);
      setActive(Math.min(Math.max(i, 0), last));
    };
    switch (e.key) {
      case "ArrowDown":
        return open ? move(active + 1) : (e.preventDefault(), openList());
      case "ArrowUp":
        return open ? move(active - 1) : (e.preventDefault(), openList());
      case "Home":
        return move(0);
      case "End":
        return move(last);
      case "Enter":
      case " ":
        e.preventDefault();
        return open ? choose(active) : openList();
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        return;
      case "Tab":
        if (open) setOpen(false);
        return;
      default:
        // Type-ahead: jump to the first option starting with the typed letters.
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const t = typeahead.current;
          window.clearTimeout(t.timer);
          t.text += e.key.toLowerCase();
          t.timer = window.setTimeout(() => (t.text = ""), 600);
          const match = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
          if (match >= 0) {
            if (!open) setOpen(true);
            setActive(match);
          }
        }
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelledBy} ${id}`}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        onBlur={() => {
          setOpen(false);
          onBlur?.();
        }}
        className={cn(
          "group flex w-full items-center justify-between gap-3 rounded-(--radius) border bg-surface px-4 py-3.5 text-left text-base transition-[border-color,box-shadow] duration-300 outline-none focus-visible:border-forest focus-visible:ring-2 focus-visible:ring-forest/15",
          invalid ? "border-red-700" : open ? "border-forest ring-2 ring-forest/15" : "border-line-strong hover:border-forest/60",
        )}
      >
        <span className={cn("truncate", selected ? "text-ink" : "text-muted/80")}>{selected?.label ?? placeholder}</span>
        <ChevronDown
          aria-hidden
          className={cn("size-4 shrink-0 text-muted transition-transform duration-300", open && "rotate-180 text-forest")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-64 origin-top overflow-auto rounded-xl border border-line bg-surface p-1.5 shadow-[0_24px_48px_-20px_rgba(20,45,59,0.45)]"
          >
            {options.map((o, i) => {
              const isSelected = o.value === value;
              return (
                <li
                  key={o.value}
                  id={optionId(i)}
                  role="option"
                  aria-selected={isSelected}
                  // Keep focus on the combobox while clicking an option.
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(i)}
                  onMouseMove={() => setActive(i)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[0.9375rem] transition-colors",
                    i === active ? "bg-sage text-forest" : "text-ink-soft",
                    isSelected && "font-semibold",
                  )}
                >
                  {o.label}
                  {isSelected && <Check aria-hidden className="size-4 shrink-0 text-forest" strokeWidth={2.5} />}
                </li>
              );
            })}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
