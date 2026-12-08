import Image from "next/image";
import { roadmap } from "@/content/company";
import { images } from "@/content/images";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { Roadmap } from "./Roadmap";

export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="section-y bg-canvas">
      <div className="container-site grid gap-7 sm:gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="max-lg:text-center lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <h2 id="about-title" className="text-h2">
              About <span className="text-forest">Wonder Cleaning</span>
            </h2>
            <p className="text-body-lg mt-6 text-ink-soft">
              Wonder Cleaning provides reliable home and office cleaning services in Woodbridge. We focus on
              delivering thorough, professional cleaning tailored to each customer&apos;s needs.
            </p>
          </Reveal>
          <ImageReveal className="relative mt-8 hidden aspect-[5/4] overflow-hidden rounded-(--radius-lg) lg:block">
            <Image
              src={images.deepClean.src}
              alt={images.deepClean.alt}
              fill
              sizes="(min-width: 1320px) 560px, 45vw"
              className="image-parallax object-cover"
            />
          </ImageReveal>
        </div>
        <div>
          <Roadmap milestones={roadmap} />
          <Reveal className="mt-10 max-lg:text-center lg:pl-[90px]">
            <ButtonLink href="/about" variant="secondary" arrow>
              Learn About Us
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
