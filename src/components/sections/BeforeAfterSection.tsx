import { projects } from "@/content/projects";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ComparisonCard } from "@/components/work/ComparisonCard";
import { cn } from "@/lib/cn";

export function BeforeAfterSection({
  className,
  showWorkLink = true,
}: {
  className?: string;
  showWorkLink?: boolean;
}) {
  const featured = projects.filter((p) => p.status === "verified").slice(0, 3);
  if (!featured.length) return null;

  return (
    <section
      aria-labelledby="results-title"
      className={cn("section-y bg-canvas-deep", className)}
    >
      <div className="container-site">
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-9 sm:gap-6 max-lg:justify-center max-lg:text-center lg:mb-12">
          <h2 id="results-title" className="text-h2">
            See the <span className="text-forest">Difference</span>
          </h2>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal
              as="li"
              key={project.id}
              delay={i * 0.06}
              className={cn(i === 2 && "sm:hidden lg:block")}
            >
              <ComparisonCard
                project={project}
                sizes="(min-width: 1320px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
              />
            </Reveal>
          ))}
        </ul>
        {showWorkLink && (
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/our-work" variant="secondary" arrow>
              View All Our Work
            </ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
