import { notFound } from "next/navigation";
import { getFaqs } from "@/content/faqs";
import { getServiceArea, serviceAreas } from "@/content/serviceAreas";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { StepsBand } from "@/components/sections/StepsBand";
import { ServiceRow } from "@/components/services/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/service-areas/[slug]">) {
  const { slug } = await params;
  const area = getServiceArea(slug);
  if (!area) return {};
  return pageMetadata({
    title: area.seo.title,
    description: area.seo.description,
    path: `/service-areas/${area.slug}`,
  });
}

export default async function ServiceAreaPage({
  params,
}: PageProps<"/service-areas/[slug]">) {
  const { slug } = await params;
  const area = getServiceArea(slug);
  if (!area) notFound();

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Service Areas", path: "/service-areas" },
          { name: area.name, path: `/service-areas/${area.slug}` },
        ]}
        title={
          <>
            Cleaning In <span className="text-forest">{area.name}</span>
          </>
        }
      />

      <StepsBand className="bg-canvas-deep" />

      <section aria-labelledby="local-title" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="max-lg:text-center lg:col-span-4">
            <h2 id="local-title" className="text-h2 text-ink">
              Local <span className="text-forest">Cleaners</span>
            </h2>
            <div className="mt-6 space-y-4 text-muted">
              {area.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal
            delay={0.08}
            className="border-b border-line lg:col-span-7 lg:col-start-6"
          >
            <h3 className="text-label mb-2 text-muted">
              Services available in {area.name}
            </h3>
            {services.map((s) => (
              <ServiceRow key={s.slug} service={s} />
            ))}
          </Reveal>
        </div>
      </section>

      <HowItWorks className="border-t border-line bg-surface" />
      <FAQSection faqs={getFaqs(["areas", "cost", "regular", "supplies"])} />
      <FinalCTA />
    </>
  );
}
