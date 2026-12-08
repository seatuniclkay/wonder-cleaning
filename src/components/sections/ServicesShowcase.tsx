import { services } from "@/content/services";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";

// The nine individual services; the domestic and deep cleaning packages sit on the services page.
const featured = services.filter((s) => s.slug !== "domestic-cleaning" && s.slug !== "deep-cleaning");

export function ServicesShowcase() {
  return (
    <section
      id="home-services"
      aria-labelledby="services-title"
      className="section-y bg-canvas-deep"
    >
      <div className="container-site">
        <SectionHeading
          id="services-title"
          title={<>Our <span className="text-forest">Services</span></>}
        />
        <div className="mt-6 grid gap-4 sm:mt-9 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, i) => (
            <Reveal
              key={service.slug}
              delay={(i % 3) * 0.08}
              className="h-full"
            >
              <ServiceCard
                service={service}
                aspect="aspect-[16/11]"
                sizes="(min-width: 1320px) 400px, (min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
        <div className="mt-9 flex justify-center">
          <ButtonLink href="/services" variant="secondary" arrow>
            View All Services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
