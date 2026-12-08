import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { serviceAreas } from "@/content/serviceAreas";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function ServiceAreaPanel({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="areas-title"
      className={cn("section-y", className)}
    >
      <div className="container-site">
        <div className="grid gap-10 overflow-hidden rounded-(--radius-lg) bg-sage px-6 py-12 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-16">
          <Reveal className="max-lg:text-center lg:col-span-7">
            <h2 id="areas-title" className="text-h2 text-ink">
              Areas We <span className="text-forest">Serve</span>
            </h2>
            <p className="text-body-lg mt-6 max-w-xl text-muted max-lg:mx-auto">
              We&apos;re a local Woodbridge cleaning company. If you live nearby
              and aren&apos;t sure whether we cover your street, just ask, we
              wll give you a straight answer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-lg:justify-center">
              <ButtonLink href="/contact" arrow>
                Check Your Area
              </ButtonLink>
              <ButtonLink href="/service-areas" variant="secondary">
                Service Areas
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-4 lg:col-start-9 lg:self-end"
          >
            <h3 className="text-label text-muted">Areas we cover</h3>
            <ul className="mt-4 border-t border-forest/15">
              {serviceAreas.map((area) => (
                <li key={area.slug} className="border-b border-forest/15">
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="group flex min-h-16 items-center justify-between gap-4 font-display text-2xl text-ink hover:text-forest"
                  >
                    <span className="flex items-center gap-3">
                      <MapPin
                        aria-hidden
                        className="size-5 text-forest-600"
                        strokeWidth={1.6}
                      />
                      {area.name}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
