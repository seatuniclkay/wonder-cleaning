import type { Project } from "@/content/projects";
import { BeforeAfter } from "./BeforeAfter";

export function ComparisonCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-(--radius-lg) border border-line bg-surface transition-[transform,border-color,box-shadow] duration-700 ease-(--ease-out-soft) hover:-translate-y-1.5 hover:border-forest hover:shadow-[0_18px_40px_-28px_rgba(20,45,59,0.45)]">
      <BeforeAfter
        before={project.before}
        after={project.after}
        label={project.title}
        sizes={sizes}
        frameClassName="aspect-[3/4]"
      />
      <div className="flex flex-1 items-center justify-between gap-4 p-5">
        <h3 className="text-h4 text-ink transition-colors group-hover:text-forest">{project.title}</h3>
        <span className="shrink-0 rounded-full bg-sage px-3 py-1 text-sm font-medium text-forest">
          {project.area}
        </span>
      </div>
    </article>
  );
}
