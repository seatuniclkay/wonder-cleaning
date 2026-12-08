"use client";

import { useEffect, useRef, type ReactNode } from "react";
import * as m from "motion/react-m";
import { X } from "lucide-react";
import { site } from "@/content/site";
import { Button, ButtonLink } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
};

/**
 * Popup shown after a form is sent. Built on the native <dialog> element, which traps focus,
 * closes on Escape and is announced as a dialog by screen readers.
 */
export function SuccessDialog({ open, onClose, title, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Keep the page behind from scrolling while the popup is up.
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="success-title"
      // Fires for Escape as well as the buttons below.
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      // A click on the backdrop lands on the <dialog> itself, not on the card inside it.
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-visible bg-transparent p-0 backdrop:bg-ink/55 backdrop:backdrop-blur-sm"
    >
      {open && (
        <m.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease }}
          className="relative rounded-2xl bg-surface px-6 pt-10 pb-7 text-center shadow-[0_40px_80px_-30px_rgba(20,45,59,0.6)] sm:px-9"
        >
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="absolute top-3 right-3 grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-sage hover:text-forest"
          >
            <X aria-hidden className="size-5" />
          </button>

          {/* Tick that draws itself inside a teal circle with a soft halo. */}
          <div className="relative mx-auto grid size-20 place-items-center">
            <m.span
              aria-hidden
              className="absolute inset-0 rounded-full bg-forest/15"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.6, 1.25, 1], opacity: [0, 1, 1] }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
            />
            <m.span
              aria-hidden
              className="relative grid size-16 place-items-center rounded-full bg-forest text-white shadow-[0_12px_28px_-10px_rgba(22,124,121,0.8)]"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
            >
              <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth={3}>
                <m.path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, ease: "easeOut", delay: 0.45 }}
                />
              </svg>
            </m.span>
          </div>

          <h2 id="success-title" className="text-h3 mt-6 text-ink">
            {title}
          </h2>
          <div className="mt-3 text-muted">{children}</div>
          <p className="mt-4 text-sm text-muted">
            Need us sooner? Call{" "}
            <a href={site.contact.phone.href} className="font-semibold text-forest underline underline-offset-2">
              {site.contact.phone.display}
            </a>
          </p>

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
            <ButtonLink href="/" variant="secondary" onClick={() => ref.current?.close()}>
              Back to Home
            </ButtonLink>
            <Button autoFocus onClick={() => ref.current?.close()}>
              Done
            </Button>
          </div>
        </m.div>
      )}
    </dialog>
  );
}
