import { projects } from "@/content/projects";
import { published } from "@/lib/drafts";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { WorkGrid } from "@/components/work/WorkGrid";

export const metadata = pageMetadata({
  title: "Our Work",
  description:
    "Before and after photos from real Wonder Cleaning jobs in and around Woodbridge. Drag each photo to compare the difference.",
  path: "/our-work",
});

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Our Work", path: "/our-work" }]}
        title={
          <>
            Our <span className="text-forest">Work</span>
          </>
        }
      />

      <section aria-label="Before and after comparisons" className="section-y">
        <div className="container-site">
          <WorkGrid projects={published(projects)} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
