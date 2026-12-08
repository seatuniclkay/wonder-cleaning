import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { LazyQuickEnquiryForm } from "@/components/forms/LazyQuickEnquiryForm";

const points = [
  "Free, no-obligation quotes",
  "Friendly customer support",
  "Local cleaning services in Woodbridge",
  "Flexible cleaning options",
];

/** Full-width closing band: message and contact options on the left, a quick enquiry form on the right. */
export function FinalCTA() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden border-t border-line bg-canvas text-ink"
    >
      <div className="container-site section-y grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal className="max-lg:text-center">
          <h2 id="cta-title" className="text-h2 max-w-xl max-lg:mx-auto">
            Get Your <span className="text-forest">Free Quote</span>
          </h2>
          <p className="text-body-lg mt-5 max-w-lg text-ink-soft max-lg:mx-auto">
            Tell us about your cleaning needs, and we&apos;ll provide a
            personalised quote tailored to your requirements.
          </p>

          <ul className="mt-8 grid gap-3 max-lg:mx-auto max-lg:w-fit max-lg:text-left">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-ink-soft">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <Check aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 max-lg:justify-center">
            <ButtonLink
              href={site.contact.phone.href}
              variant="secondary"
              size="lg"
              icon={<Phone aria-hidden className="size-4" />}
            >
              {site.contact.phone.international}
            </ButtonLink>
            <Link
              href={site.cta.quote.href}
              className="group inline-flex min-h-11 items-center gap-2 font-display font-semibold text-forest hover:text-forest-800"
            >
              Need a detailed quote?
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line bg-surface p-5 text-ink shadow-[0_30px_60px_-36px_rgba(20,45,59,0.45)] sm:p-8 lg:p-10">
            <h3 className="text-h3 text-ink">
              Request Your <span className="text-forest">Free Quote</span>
            </h3>
            <p className="mt-2 mb-7 text-sm text-muted">
              Complete the form below, and we&apos;ll get back to you with a
              personalised quote.
            </p>
            <LazyQuickEnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
