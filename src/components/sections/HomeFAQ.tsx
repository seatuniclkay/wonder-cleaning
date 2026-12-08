import { faqCategories, faqs } from "@/content/faqs";
import { published } from "@/lib/drafts";
import { FAQTabs } from "@/components/faq/FAQTabs";
import { Reveal } from "@/components/ui/Reveal";

/** Home page FAQ: heading on the left, questions grouped into topic tabs on the right. */
export function HomeFAQ() {
  const items = published(faqs);
  const groups = faqCategories
    .map((category) => ({ category, items: items.filter((f) => f.category === category) }))
    .filter((g) => g.items.length > 0);
  if (groups.length === 0) return null;

  return (
    <section aria-labelledby="home-faq-title" className="section-y bg-canvas-deep">
      <div className="container-site grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="max-lg:text-center lg:col-span-4">
          <p className="text-label text-forest">FAQ</p>
          <h2 id="home-faq-title" className="text-h2 mt-3 text-ink">
            Frequently Asked <span className="text-forest">Questions</span>
          </h2>
          <p className="mt-6 max-w-sm text-muted max-lg:mx-auto">
            Find answers to common questions about our cleaning services, pricing, bookings, and service areas.
          </p>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <FAQTabs groups={groups} />
        </Reveal>
      </div>
    </section>
  );
}
