import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Wonder Cleaning in Woodbridge. Call, email or send us a message about home cleaning, deep cleans or any of our services.",
  path: "/contact",
});

const channels = [
  { icon: Phone, label: "Call us", value: site.contact.phone.international, href: site.contact.phone.href },
  { icon: Mail, label: "Email us", value: site.contact.email, href: `mailto:${site.contact.email}` },
  { icon: MapPin, label: "Based in", value: site.location.locality },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title={
          <>
            Contact <span className="text-forest">Us</span>
          </>
        }
      />

      {/* Band with contact details on the left and the message form on the right. */}
      <section aria-labelledby="contact-title" className="section-y bg-canvas-deep text-ink">

        <div className="container-site grid items-stretch gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="flex flex-col max-lg:text-center">
            <h2 id="contact-title" className="text-h2 max-w-xl max-lg:mx-auto">
              Get In Touch With <span className="text-forest">Wonder Cleaning</span>
            </h2>
            <p className="text-body-lg mt-5 max-w-lg text-ink-soft max-lg:mx-auto">
              Have a question or need to get in touch? We&apos;re here to help and will get back to you as soon as
              possible.
            </p>

            <ul className="mt-8 divide-y divide-line rounded-(--radius-lg) border border-line bg-surface shadow-[0_20px_40px_-32px_rgba(20,45,59,0.45)] px-5 sm:px-6 lg:mb-8 max-lg:mx-auto max-lg:max-w-md max-lg:text-left">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4 py-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                    <Icon aria-hidden className="size-[18px]" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 block font-display text-lg font-semibold break-all text-ink transition-colors hover:text-forest"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-display text-lg font-semibold text-ink">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {site.openingHours && <p className="mt-6 text-muted">{site.openingHours}</p>}

            <div className="mt-8 rounded-2xl bg-forest-950 p-6 text-white sm:p-7 lg:mt-auto">
              <p className="font-display text-2xl font-bold">Looking for a price?</p>
              <p className="mt-2 text-white/75">Our quick quote form gets us everything we need in one go.</p>
              <ButtonLink href={site.cta.quote.href} variant="light" arrow className="mt-6">
                Get a Free Quote
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 text-ink shadow-[0_30px_60px_-36px_rgba(20,45,59,0.45)] sm:p-8 lg:p-10">
            <h3 className="text-h3 text-ink">
              Send A <span className="text-forest">Message</span>
            </h3>
            <p className="mt-2 mb-7 text-sm text-muted">We&apos;ll reply by email or phone, whichever you prefer.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
