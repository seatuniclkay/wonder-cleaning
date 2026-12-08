import { Mail, Phone } from "lucide-react";
import { faqCategories, faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { published, verifiedOnly } from "@/lib/drafts";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Wonder Cleaning — pricing, cleaning supplies, regular and one-off cleans, and the areas we cover in Woodbridge.",
  path: "/faq",
});

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

export default function FAQPage() {
  const items = published(faqs);
  const groups = faqCategories
    .map((category) => ({ category, items: items.filter((f) => f.category === category) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <JsonLd data={faqSchema(verifiedOnly(faqs))} />
      <PageHero
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        description="Find answers to common questions about our cleaning services, pricing, bookings, and service areas."
        title={
          <>
            Frequently Asked <span className="text-forest">Questions</span>
          </>
        }
      />

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <nav aria-label="FAQ categories">
                <p className="text-label text-muted">Topics</p>
                <ul className="mt-4 space-y-1">
                  {groups.map((g) => (
                    <li key={g.category}>
                      <a href={`#${slug(g.category)}`} className="inline-flex min-h-10 items-center text-ink-soft hover:text-forest">
                        {g.category}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-10 rounded-(--radius-lg) bg-sage p-6">
                <p className="font-display text-xl text-ink">Still have a question?</p>
                <div className="mt-4 space-y-1 text-sm">
                  <a href={site.contact.phone.href} className="flex min-h-10 items-center gap-2.5 text-ink-soft hover:text-forest">
                    <Phone aria-hidden className="size-4 text-forest-600" /> {site.contact.phone.display}
                  </a>
                  <a href={`mailto:${site.contact.email}`} className="flex min-h-10 items-center gap-2.5 break-all text-ink-soft hover:text-forest">
                    <Mail aria-hidden className="size-4 shrink-0 text-forest-600" /> {site.contact.email}
                  </a>
                </div>
                <ButtonLink href="/contact" arrow className="mt-5 w-full">
                  Contact Us
                </ButtonLink>
              </div>
            </div>
          </aside>

          <div className="space-y-16 lg:col-span-8 lg:col-start-5">
            {groups.map((g, gi) => (
              <section key={g.category} id={slug(g.category)} aria-labelledby={`${slug(g.category)}-title`} className="scroll-mt-28">
                <h2 id={`${slug(g.category)}-title`} className="text-h3 mb-4 text-forest-950">
                  {g.category}
                </h2>
                <FAQAccordion faqs={g.items} defaultOpen={gi === 0 ? 0 : null} />
              </section>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
