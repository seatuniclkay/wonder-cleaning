"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { mainNav } from "@/content/navigation";
import { serviceHref, services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeService, setActiveService] = useState(services[0].slug);
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const megaId = useId();
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMegaOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const active = services.find((s) => s.slug === activeService) ?? services[0];

  return (
    <>
      <div className="hidden border-b border-white/10 bg-forest-950 lg:block">
        <div className="container-site flex min-h-14 items-center justify-between gap-6 py-2 text-[0.8125rem] text-white/80">
          <div className="flex items-center gap-7">
            <span className="flex items-center gap-2">
              <MapPin aria-hidden className="size-4 text-mint" />
              Woodbridge, UK
            </span>
            <a
              className="flex min-h-11 items-center gap-2 transition-colors hover:text-mint"
              href={`mailto:${site.contact.email}`}
            >
              <Mail aria-hidden className="size-4 text-mint" />
              {site.contact.email}
            </a>
            <a
              className="flex min-h-11 items-center gap-2 transition-colors hover:text-mint"
              href={site.contact.phone.href}
            >
              <Phone aria-hidden className="size-4 text-mint" />
              {site.contact.phone.international}
            </a>
          </div>
          <SocialLinks light />
        </div>
      </div>
      {/* Transparent sticky strip that takes no layout space (-mb), so each page's first section
          sits behind the glass. Only the panel and dropdown take clicks. */}
      <header className="pointer-events-none sticky top-0 z-40 -mb-(--header-h) pt-3 lg:pt-4">
        <div className="container-site">
          <div className="relative">
            <div className="pointer-events-auto flex h-[4.5rem] items-center justify-between gap-3 rounded-2xl bg-linear-to-br from-white/65 to-sage/55 px-3 shadow-[0_12px_40px_-18px_rgba(20,45,59,0.45)] backdrop-blur-[28px] backdrop-saturate-150 sm:gap-6 sm:px-5 lg:h-20 lg:px-6">
              <Logo />

              <nav aria-label="Main" className="hidden lg:block">
                <ul className="flex items-center gap-0.5 xl:gap-1.5">
                  {mainNav.map((item) =>
                    item.href === "/services" ? (
                      <li
                        key={item.href}
                        onMouseEnter={openMega}
                        onMouseLeave={scheduleClose}
                      >
                        <div className="flex items-center">
                          <Link
                            href={item.href}
                            className={cn(
                              navLink,
                              isActive(item.href) ? navActive : navInactive,
                            )}
                            aria-current={
                              isActive(item.href) ? "page" : undefined
                            }
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            className="-ml-2 grid size-10 place-items-center rounded-full text-ink transition-colors duration-500 hover:bg-sage hover:text-forest"
                            aria-expanded={megaOpen}
                            aria-controls={megaId}
                            aria-label="Show services menu"
                            onClick={() =>
                              megaOpen ? setMegaOpen(false) : openMega()
                            }
                          >
                            <ChevronDown
                              aria-hidden
                              className={cn(
                                "size-[18px] transition-transform duration-500",
                                megaOpen && "rotate-180",
                              )}
                            />
                          </button>
                        </div>
                      </li>
                    ) : (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            navLink,
                            isActive(item.href) ? navActive : navInactive,
                          )}
                          aria-current={
                            isActive(item.href) ? "page" : undefined
                          }
                        >
                          {item.label}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </nav>

              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href={site.contact.phone.href}
                  className="grid size-11 place-items-center rounded-xl border border-ink/10 bg-white/50 text-forest backdrop-blur-md transition-colors hover:border-forest hover:bg-white/80 lg:hidden"
                  aria-label={`Call ${site.name} on ${site.contact.phone.display}`}
                >
                  <Phone aria-hidden className="size-[18px]" />
                </a>
                <div className="hidden sm:block">
                  <ButtonLink href={site.cta.quote.href} arrow className="text-white!">
                    Get a Quote
                  </ButtonLink>
                </div>
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-xl bg-forest text-white shadow-[0_8px_20px_-10px_rgba(22,124,121,0.8)] lg:hidden"
                  aria-label="Open menu"
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-menu"
                  onClick={() => setMobileOpen(true)}
                >
                  <Menu aria-hidden className="size-5" />
                </button>
              </div>
            </div>

            <AnimatePresence>
              {megaOpen && (
                <m.div
                  id={megaId}
                  key="mega"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.5 }}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleClose}
                  className="pointer-events-auto absolute inset-x-0 top-full mt-3 hidden overflow-hidden rounded-2xl border border-white/70 bg-white/95 shadow-[0_30px_60px_-30px_rgba(20,45,59,0.5)] backdrop-blur-xl backdrop-saturate-150 lg:block"
                >
                  <div className="grid grid-cols-12 gap-10 px-8 py-9">
                    <div className="col-span-3 flex flex-col justify-between border-r border-line pr-10">
                      <div>
                        <p className="font-display text-[1.75rem] leading-tight font-extrabold text-ink">
                          Our <span className="text-forest">Services</span>
                        </p>
                      </div>
                      <Link
                        href="/services"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline hover:underline-offset-4"
                      >
                        View all services{" "}
                        <ArrowUpRight aria-hidden className="size-4" />
                      </Link>
                    </div>
                    <ul className="col-span-5 grid grid-cols-2 content-start gap-x-4 gap-y-1">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={serviceHref(s.slug)}
                            onClick={() => setMegaOpen(false)}
                            onMouseEnter={() => setActiveService(s.slug)}
                            onFocus={() => setActiveService(s.slug)}
                            className={cn(
                              "flex min-h-11 items-center rounded-lg px-3 font-display text-[1.0625rem] leading-snug font-semibold transition-colors duration-500",
                              activeService === s.slug
                                ? "bg-sage text-forest"
                                : "text-ink",
                            )}
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="col-span-4">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-(--radius) bg-canvas-deep">
                        <AnimatePresence initial={false}>
                          <m.div
                            key={active.slug}
                            className="absolute inset-0"
                            initial={{ opacity: 0, scale: 1.03 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.7 }}
                          >
                            <Image
                              src={active.image.src}
                              alt=""
                              fill
                              sizes="(min-width: 1320px) 400px, 30vw"
                              className="object-cover"
                            />
                          </m.div>
                        </AnimatePresence>
                      </div>
                      <p className="mt-3 min-h-10 text-sm text-muted">
                        {active.summary}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-4 rounded-(--radius) bg-forest px-5 py-4 text-white">
                        <p className="text-sm">Not sure what you need?</p>
                        <Link
                          href={site.cta.quote.href}
                          className="text-sm font-semibold underline underline-offset-4 hover:text-mint text-white!"
                        >
                          Get a Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobile} isActive={isActive} />
    </>
  );
}

// Pill fills in behind the label while an accent bar draws out from the centre.
// Hover: a soft pill fills in behind the label (inactive links only).
const navLink = [
  "relative isolate inline-flex min-h-11 items-center rounded-full px-3 text-base font-semibold tracking-[-0.01em] transition-colors duration-500 hover:text-forest xl:px-4 xl:text-[1.0625rem]",
  "before:absolute before:inset-0 before:-z-10 before:scale-75 before:rounded-full before:opacity-0 before:transition-[transform,opacity,box-shadow,background-color] before:duration-500 hover:before:scale-100 hover:before:opacity-100",
  "focus-visible:before:scale-100 focus-visible:before:opacity-100",
].join(" ");
// Current page: only the pill's bottom border is drawn, so it reads as a glowing curve under the label.
const navActive =
  "text-forest before:scale-100 before:border-b-2 before:border-leaf before:opacity-100 before:shadow-[0_8px_12px_-7px_rgba(33,166,161,0.95)]";
const navInactive = "text-ink before:bg-sage";
