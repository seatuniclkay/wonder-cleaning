import { roadmap } from "@/content/company";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { MissionVision } from "@/components/sections/MissionVision";
import { Roadmap } from "@/components/sections/Roadmap";
import { ServiceAreaPanel } from "@/components/sections/ServiceAreaPanel";
import { ButtonLink } from "@/components/ui/Button";
import { ImageWithBadge } from "@/components/ui/ImageWithBadge";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Wonder Cleaning provides dependable home and office cleaning services in Woodbridge. We focus on careful cleaning, clear communication, and services tailored to the needs of each customer.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        title={
          <>
            About <span className="text-forest">Us</span>
          </>
        }
      ></PageHero>

      {/* Intro: text on the left, photo with an overlapping card on the right. */}
      <section aria-labelledby="about-intro-title" className="section-y bg-canvas-deep">
        <div className="container-site grid items-center gap-7 sm:gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal className="max-lg:text-center">
            <h2 id="about-intro-title" className="text-h2 text-ink">
              A Cleaner Space, <span className="text-forest">A Better Everyday Experience</span>
            </h2>
            <p className="text-body-lg mt-6 max-w-lg text-ink-soft max-lg:mx-auto">
              Wonder Cleaning provides dependable home and office cleaning services in Woodbridge. We focus on careful cleaning, clear communication, and services tailored to the needs of each customer.
            </p>
          </Reveal>
          <ImageWithBadge image={images.aboutHero} />
        </div>
      </section>

      <section aria-labelledby="story-title" className="section-y">
        <div className="container-site">
          <Reveal className="text-center">
            <h2 id="story-title" className="text-h2 text-ink">
              Our <span className="text-forest">Story</span>
            </h2>
          </Reveal>
          <Roadmap
            milestones={roadmap}
            layout="alternate"
            className="mx-auto mt-12 max-w-5xl lg:mt-16"
          />
          <Reveal className="mt-12 flex justify-center">
            <ButtonLink href={site.cta.quote.href} arrow>
              Get Your Free Quote
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <MissionVision />

      <ServiceAreaPanel />
    </>
  );
}
