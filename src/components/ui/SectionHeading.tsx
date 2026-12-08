import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = {
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
  tone?: "dark" | "light";
  /** "split" puts the intro beside the title on large screens. */
  layout?: "stacked" | "split";
  className?: string;
  id?: string;
};

export function SectionHeading({
  title,
  intro,
  as: Tag = "h2",
  tone = "dark",
  layout = "stacked",
  className,
  id,
}: Props) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        layout === "split"
          ? "grid gap-6 max-lg:text-center lg:grid-cols-12 lg:items-end lg:gap-10"
          : "max-w-3xl max-lg:mx-auto max-lg:text-center",
        className,
      )}
    >
      <Reveal className={layout === "split" ? "lg:col-span-7" : undefined}>
        <Tag
          id={id}
          className={cn(
            Tag === "h1" ? "text-h1" : "text-h2",
            light ? "text-cream" : "text-ink",
          )}
        >
          {title}
        </Tag>
      </Reveal>
      {intro && (
        <Reveal
          delay={0.08}
          className={cn(
            "text-body-lg",
            light ? "text-white/75" : "text-muted",
            layout === "split" ? "lg:col-span-5 lg:pb-2" : "mt-6 max-w-2xl max-lg:mx-auto",
          )}
        >
          {intro}
        </Reveal>
      )}
    </div>
  );
}
