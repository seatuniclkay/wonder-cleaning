"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Mail, Phone, X } from "lucide-react";
import { mainNav } from "@/content/navigation";
import { serviceHref, services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { SocialLinks } from "./SocialLinks";
import { Logo } from "./Logo";

type Props = {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ open, onClose, isActive }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (media.matches) onClose();
    };
    media.addEventListener("change", onResize);
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      media.removeEventListener("change", onResize);
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          data-reveal
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-forest-950/85 text-cream backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.55, ease },
          }}
          transition={{ duration: 0.8, ease }}
        >
          <div className="container-site flex h-[4.5rem] shrink-0 items-center justify-between">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="grid size-11 place-items-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-white/20"
              aria-label="Close menu"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div className="container-site flex flex-1 flex-col pt-6 pb-10">
            <nav aria-label="Mobile">
              <ul className="border-t border-white/10">
                {mainNav.map((item, i) => (
                  <m.li
                    key={item.href}
                    className="border-b border-white/10"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.045,
                      duration: 0.5,
                      ease,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-3.5 font-display text-[2rem] leading-tight font-extrabold tracking-tight transition-[color,padding] duration-500 hover:pl-2 hover:text-mint",
                        isActive(item.href) ? "text-mint" : "text-cream",
                      )}
                    >
                      {item.label}
                    </Link>
                  </m.li>
                ))}
              </ul>
            </nav>

            <m.div
              className="mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <p className="text-label text-mint">Services</p>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={serviceHref(s.slug)}
                      onClick={onClose}
                      className="inline-flex min-h-11 items-center text-[1.0625rem] text-white/80 hover:text-white"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </m.div>

            <m.div
              className="mt-auto pt-10"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5, ease }}
            >
              <div className="flex flex-col gap-1 text-white/80">
                <a
                  href={site.contact.phone.href}
                  className="inline-flex min-h-11 items-center gap-3 hover:text-white"
                >
                  <Phone aria-hidden className="size-4 text-mint" />{" "}
                  {site.contact.phone.display}
                </a>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex min-h-11 items-center gap-3 break-all hover:text-white"
                >
                  <Mail aria-hidden className="size-4 shrink-0 text-mint" />{" "}
                  {site.contact.email}
                </a>
              </div>
              <div className="mt-4">
                <SocialLinks light />
              </div>
              <ButtonLink
                href={site.cta.quote.href}
                variant="primary"
                size="lg"
                arrow
                className="mt-6 w-full"
                onClick={onClose}
              >
                Get a Quote
              </ButtonLink>
            </m.div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
