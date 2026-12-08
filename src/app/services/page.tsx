import Image from "next/image";
import { Check } from "lucide-react";
import { getFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { StepsBand } from "@/components/sections/StepsBand";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

export const metadata = pageMetadata({
  title: "Cleaning Services in Woodbridge",
  description:
    "Kitchen, bathroom, living room, hallway, bedroom, upholstery, carpet, window, garden, domestic and deep cleaning in Woodbridge. Explore Wonder Cleaning's services and get a free quote.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      {services.map((service) => (
        <JsonLd key={service.slug} data={serviceSchema(service)} />
      ))}
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        title={
          <>
            Our <span className="text-forest">Services</span>
          </>
        }
      ></PageHero>

      <section aria-label="All services" className="section-y">
        <div className="container-site space-y-14 sm:space-y-24 lg:space-y-36">
          {services.map((service, i) => {
            const flip = i % 2 === 1;
            return (
              // Service links elsewhere point at this id (/services#slug); the scroll margin keeps
              // the section clear of the floating header when the page jumps to it.
              <article
                key={service.slug}
                id={service.slug}
                aria-labelledby={`${service.slug}-title`}
                className="grid scroll-mt-[calc(var(--header-h)+2rem)] items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <ImageReveal
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden rounded-(--radius-lg) bg-canvas-deep lg:col-span-7",
                    flip && "lg:order-2",
                  )}
                >
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 1320px) 720px, (min-width: 1024px) 56vw, 100vw"
                    className="object-cover"
                  />
                </ImageReveal>
                <Reveal
                  className={cn(
                    "min-w-0 max-lg:text-center lg:col-span-5",
                    flip ? "lg:order-1 lg:pr-6" : "lg:pl-6",
                  )}
                >
                  <h2 id={`${service.slug}-title`} className="text-h2 mt-3 text-ink">
                    {service.name}
                  </h2>
                  <p className="text-body-lg mt-5 text-muted">
                    {service.intro}
                  </p>
                  <ul className="mt-7 space-y-2.5 border-t border-line pt-6 max-lg:mx-auto max-lg:w-fit max-lg:text-left">
                    {service.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-ink-soft"
                      >
                        <Check
                          aria-hidden
                          className="size-4 shrink-0 text-forest-600"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={`${site.cta.quote.href}?service=${service.slug}`}
                    variant="secondary"
                    arrow
                    className="mt-8 max-sm:whitespace-normal max-sm:text-center"
                  >
                    Get a Quote for {service.name}
                  </ButtonLink>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <StepsBand className="bg-canvas-deep" />

      <HowItWorks className="border-t border-line bg-surface" />
      <FAQSection
        faqs={getFaqs(["cost", "regular", "deep", "offices", "supplies"])}
      />
      <FinalCTA />
    </>
  );
}
