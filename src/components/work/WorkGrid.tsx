"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ComparisonCard } from "./ComparisonCard";

export function WorkGrid({ projects }: { projects: Project[] }) {
  const areas = ["All", ...new Set(projects.map((p) => p.area))];
  const [area, setArea] = useState("All");
  const shown = area === "All" ? projects : projects.filter((p) => p.area === area);

  return (
    <div>
      <div role="group" aria-label="Filter by area" className="flex flex-wrap gap-2">
        {areas.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={a === area}
            onClick={() => setArea(a)}
            className={cn(
              "min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors",
              a === area
                ? "border-forest bg-forest text-white"
                : "border-line text-ink-soft hover:border-forest hover:text-forest",
            )}
          >
            {a}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} comparisons
      </p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <li key={project.id}>
            <ComparisonCard project={project} sizes="(min-width: 1320px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw" />
          </li>
        ))}
      </ul>
    </div>
  );
}
