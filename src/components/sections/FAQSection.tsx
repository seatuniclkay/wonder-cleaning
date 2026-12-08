import type { ReactNode } from "react";
import type { Faq } from "@/content/faqs";
import { published } from "@/lib/drafts";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type Props = {
  faqs: Faq[];
  title?: ReactNode;
  showAllLink?: boolean;
  className?: string;
};

export function FAQSection({ faqs, title = <>Common <span className="text-forest">Questions</span></>, showAllLink = true, className }: Props) {
  const items = published(faqs);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="faq-title" className={cn("section-y", className)}>
      <div className="container-site grid gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="max-lg:text-center lg:col-span-4">
          <h2 id="faq-title" className="text-h2 text-ink">
            {title}
          </h2>
          <p className="mt-6 max-w-sm text-muted max-lg:mx-auto">
            Can&apos;t find what you&apos;re looking for? Get in touch and we&apos;ll be happy to help.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 max-lg:justify-center">
            {showAllLink && (
              <ButtonLink href="/faq" variant="secondary" arrow>
                All FAQs
              </ButtonLink>
            )}
            <ButtonLink href="/contact" variant="text">
              Contact us
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <FAQAccordion faqs={items} />
        </Reveal>
      </div>
    </section>
  );
}
