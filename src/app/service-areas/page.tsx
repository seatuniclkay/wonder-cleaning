import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceAreas } from "@/content/serviceAreas";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMetadata({
  title: "Service Areas",
  description:
    "Wonder Cleaning is based in Woodbridge and cleans homes across the town. Check whether we cover your area and request a free quote.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Service Areas", path: "/service-areas" }]}
        title={
          <>
            Service <span className="text-forest">Areas</span>
          </>
        }
      />

      <section aria-labelledby="areas-list-title" className="section-y">
        <div className="container-site">
          <Reveal className="max-lg:text-center">
            <h2 id="areas-list-title" className="text-h2 text-ink">
              Areas We <span className="text-forest">Cover</span>
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-8">
            {serviceAreas.map((area) => (
              <Reveal as="li" key={area.slug}>
                <Link
                  href={`/service-areas/${area.slug}`}
                  className="group grid overflow-hidden rounded-(--radius-lg) border border-line bg-surface md:grid-cols-2"
                >
                  <div className="relative aspect-[16/10] bg-canvas-deep md:aspect-auto md:min-h-80">
                    <Image
                      src={area.image.src}
                      alt={area.image.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.6s] ease-(--ease-out-soft) group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-8 p-8 lg:p-12">
                    <div>
                      {area.isPrimary && <p className="text-label text-forest-600">Home base</p>}
                      <h3 className="text-h2 mt-3 text-ink group-hover:text-forest">{area.name}</h3>
                      <p className="mt-4 max-w-md text-muted">{area.intro}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 font-semibold text-forest">
                      Cleaning in {area.name}
                      <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-12 flex flex-col gap-4 rounded-(--radius-lg) bg-sage p-8 max-sm:items-center max-sm:text-center sm:flex-row sm:items-center sm:justify-between lg:p-10">
            <p className="font-display text-2xl text-ink">Not on the list? Ask us — we may still be able to help.</p>
            <ButtonLink href="/contact" arrow>
              Contact Us
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
