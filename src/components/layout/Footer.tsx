import Link from "next/link";
import { ArrowRight, Bath, Blinds, BrushCleaning, CookingPot, House, Mail, MapPin, Phone, Sparkles, type LucideIcon } from "lucide-react";
import { companyNav, legalNav } from "@/content/navigation";
import { serviceHref, services } from "@/content/services";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const heading = "text-label text-mint";
const link = "inline-flex min-h-10 items-center gap-3 text-sm text-white/80 transition-colors hover:text-mint";
const featuredServices: { slug: string; icon: LucideIcon }[] = [
  { slug: "domestic-cleaning", icon: House },
  { slug: "kitchen-cleaning", icon: CookingPot },
  { slug: "bathroom-cleaning", icon: Bath },
  { slug: "carpet-cleaning", icon: BrushCleaning },
  { slug: "window-cleaning", icon: Blinds },
  { slug: "deep-cleaning", icon: Sparkles },
];

function ContactRow({ icon: Icon, label, value, href }: { icon: LucideIcon; label: string; value: string; href?: string }) {
  const body = <>
    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-forest text-mint">
      <Icon aria-hidden className="size-[18px]" />
    </span>
    <span className="min-w-0 text-sm font-medium [overflow-wrap:anywhere]">
      <span className="sr-only">{label}: </span>{value}
    </span>
  </>;
  const row = "flex min-h-12 items-center gap-3 rounded-xl bg-white/5 p-2 text-white transition-colors";
  return href ? <a href={href} className={`${row} hover:bg-white/10`}>{body}</a> : <div className={row}>{body}</div>;
}

export function Footer() {
  return (
    <footer className="bg-forest-950 text-white">
      <div className="container-site py-8 sm:py-10">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-forest-900 px-5 sm:px-8 lg:px-10">
          <div className="grid gap-9 py-8 sm:grid-cols-2 sm:py-10 lg:grid-cols-[1fr_1fr_.8fr_1.15fr] lg:gap-7">
            <div className="max-sm:text-center lg:border-r lg:border-white/15 lg:pr-7">
              <Logo size="lg" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80 max-sm:mx-auto">
                Reliable home and office cleaning services in Woodbridge.
              </p>
              <div className="mt-5 flex max-sm:justify-center"><SocialLinks light /></div>
            </div>
            <nav aria-labelledby="footer-services" className="lg:border-r lg:border-white/15 lg:pr-7">
              <h2 id="footer-services" className={heading}>Our Services</h2>
              <ul className="mt-4">
                {featuredServices.map(({ slug, icon: Icon }) => {
                  const service = services.find((item) => item.slug === slug);
                  return service ? <li key={slug}>
                    <Link href={serviceHref(slug)} className={link}>
                      <Icon aria-hidden className="size-4 shrink-0 text-mint" />{service.name}
                    </Link>
                  </li> : null;
                })}
              </ul>
              <Link href="/services" className="group mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-mint transition-colors hover:text-white">
                View All Services <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </nav>
            <nav aria-labelledby="footer-company" className="lg:border-r lg:border-white/15 lg:pr-7">
              <h2 id="footer-company" className={heading}>Company</h2>
              <ul className="mt-4">
                {companyNav.map((item) => <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>)}
              </ul>
            </nav>
            <div>
              <h2 className={heading}>Get In Touch</h2>
              <address className="mt-4 grid gap-3 not-italic">
                <ContactRow icon={Phone} label="Call us" value={site.contact.phone.display} href={site.contact.phone.href} />
                <ContactRow icon={Mail} label="Email us" value={site.contact.email} href={`mailto:${site.contact.email}`} />
                <ContactRow icon={MapPin} label="Based in" value={`${site.location.locality}, UK`} />
              </address>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/20 py-5 text-xs text-white/75 lg:flex-row">
            <p className="text-center">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              {legalNav.map((item) => <Link key={item.href} href={item.href} className="inline-flex min-h-10 items-center transition-colors hover:text-white">{item.label}</Link>)}
              <a href="https://uniclkay.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center transition-colors hover:text-white">Website by UNIC LKAY</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
