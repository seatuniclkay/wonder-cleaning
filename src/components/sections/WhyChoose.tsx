import type { ReactNode } from "react";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { ImageWithBadge } from "@/components/ui/ImageWithBadge";
import { Reveal } from "@/components/ui/Reveal";
import { StepsBand } from "./StepsBand";

const defaultTitle = (
  <>
    Why Choose <span className="text-forest">Us</span>
  </>
);

export function WhyChoose({ title = defaultTitle }: { title?: ReactNode }) {
  return (
    <>
      <section
        aria-labelledby="why-title"
        className="section-y bg-canvas-deep"
      >
        <div className="container-site">
          <div className="grid items-center gap-7 sm:gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal className="max-lg:text-center">
              <h2 id="why-title" className="text-h2">
                {title}
              </h2>
              <p className="text-body-lg mt-6 max-w-lg text-ink-soft max-lg:mx-auto">
                At Wonder Cleaning, we focus on delivering dependable cleaning
                services with attention to detail. From everyday household
                cleaning to specialised cleaning tasks, we aim to leave every
                space fresh, clean, and welcoming.
              </p>
              <p className="mt-4 max-w-lg text-muted max-lg:mx-auto">
                Whether you need a one-off clean or regular cleaning support,
                our team is here to help.
              </p>
              <ButtonLink
                href={site.cta.quote.href}
                arrow
                className="mt-8 text-white!"
              >
                Get a Quote
              </ButtonLink>
            </Reveal>

            <ImageWithBadge
              image={images.livingRoom}
              title={
                <>
                  Reliable Cleaning, <span className="text-forest">Every Time</span>
                </>
              }
              body="Professional cleaning services delivered with care and attention to detail."
            />
          </div>
        </div>
      </section>
      <StepsBand className="bg-canvas-deep" />
    </>
  );
}
