import { Eye, Target, type LucideIcon } from "lucide-react";
import { about } from "@/content/company";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const items: { title: string; text: string; icon: LucideIcon; card: string; badge: string }[] = [
  {
    title: "Our Mission",
    text: about.mission,
    icon: Target,
    card: "bg-forest text-white",
    badge: "bg-mint text-ink group-hover:bg-white group-hover:text-forest",
  },
  {
    title: "Our Vision",
    text: about.vision,
    icon: Eye,
    card: "bg-ink text-white",
    badge: "bg-leaf text-white group-hover:bg-mint group-hover:text-ink",
  },
];

export function MissionVision({ className }: { className?: string }) {
  return (
    <section aria-labelledby="mission-vision-title" className={cn("section-y bg-canvas-deep", className)}>
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="mission-vision-title" className="text-h2 text-ink">
            Our Mission <span className="text-forest">&amp; Vision</span>
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {items.map(({ title, text, icon: Icon, card, badge }, i) => (
            <Reveal key={title} delay={i * 0.1} className="h-full">
              <article
                className={cn(
                  "group relative isolate flex h-full flex-col overflow-hidden rounded-(--radius-lg) p-6 transition-[transform,box-shadow] duration-700 ease-(--ease-out-soft) hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(20,45,59,0.7)] sm:p-10 lg:p-12",
                  card,
                )}
              >
                {/* Oversized watermark icon */}
                <Icon
                  aria-hidden
                  strokeWidth={1}
                  className="absolute -right-10 -bottom-10 -z-10 size-64 text-white/[0.07] transition-transform duration-1000 ease-(--ease-out-soft) group-hover:scale-110 group-hover:-rotate-6"
                />
                <span className="[perspective:600px]">
                  <span
                    className={cn(
                      "grid size-16 place-items-center rounded-full border-4 border-white/90 transition-[transform,background-color,color] duration-[1200ms] ease-in-out [transform-style:preserve-3d] group-hover:[transform:rotateY(360deg)]",
                      badge,
                    )}
                  >
                    <Icon aria-hidden className="size-7" strokeWidth={1.7} />
                  </span>
                </span>
                <h3 className="mt-7 font-display text-2xl font-extrabold tracking-tight lg:text-3xl">{title}</h3>
                <span aria-hidden className="mt-5 block h-1 w-12 rounded-full bg-mint transition-[width] duration-700 group-hover:w-24" />
                <p className="mt-6 text-lg leading-relaxed text-white lg:text-xl">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
