import Link from "next/link";
import { BadgeCheck, Headset, UsersRound, type LucideIcon } from "lucide-react";
import { ScrollRise } from "@/components/motion/ScrollRise";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type Feature = {
  title: string;
  body: string;
  href: string;
  icon: LucideIcon;
  tone: "teal" | "mint";
};

const features: Feature[] = [
  {
    title: "Reliable Cleaners",
    body: "Our cleaners arrive on time, fully equipped and ready to care for your space.",
    href: "/about",
    icon: UsersRound,
    tone: "teal",
  },
  {
    title: "Quality Focused",
    body: "We pay attention to every detail and use eco-friendly products wherever possible.",
    href: "/services",
    icon: BadgeCheck,
    tone: "teal",
  },
  {
    title: "Friendly Support",
    body: "Our friendly team is here to answer your questions and provide a free, no-obligation quote.",
    href: "/contact",
    icon: Headset,
    tone: "teal",
  },
];

/** Card and icon-badge colours for rest and hover/focus. Colours come from the existing theme tokens. */
const tones = {
  teal: {
    card: "bg-forest text-white hover:bg-ink focus-visible:bg-ink",
    body: "text-white",
    badge:
      "bg-mint text-ink group-hover:bg-leaf group-hover:text-white group-focus-visible:bg-leaf group-focus-visible:text-white",
  },
  mint: {
    card: "bg-mint text-ink hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white",
    body: "text-ink-soft group-hover:text-white/85 group-focus-visible:text-white/85",
    badge:
      "bg-forest text-white group-hover:bg-leaf group-focus-visible:bg-leaf",
  },
};

export function FeatureCards() {
  return (
    // Negative top margin pulls the panel up over the bottom of the hero.
    <section
      aria-label="Why customers choose us"
      className="relative isolate z-20 -mt-10 before:absolute before:inset-x-0 before:top-10 before:bottom-0 before:-z-10 before:bg-canvas-deep sm:-mt-20 sm:before:top-20 lg:-mt-28 lg:before:top-28"
    >
      <div className="container-site relative">
        <ScrollRise>
          <ul className="grid gap-3 rounded-(--radius-lg) bg-sage p-3 shadow-[0_30px_60px_-30px_rgba(20,45,59,0.5)] sm:gap-5 sm:p-8 md:grid-cols-3 lg:gap-7 lg:p-12">
            {features.map(({ title, body, href, icon: Icon, tone }, i) => (
              <Reveal as="li" key={title} delay={i * 0.08} className="h-full">
                <Link
                  href={href}
                  className={cn(
                    "group flex h-full items-center gap-4 rounded-(--radius) p-5 sm:gap-5 sm:p-7 md:flex-col md:text-center lg:flex-row lg:items-start lg:text-left transition-[background-color,color,transform,box-shadow] duration-700 ease-(--ease-out-soft) hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-24px_rgba(20,45,59,0.55)] focus-visible:-translate-y-1.5 lg:p-8",
                    tones[tone].card,
                  )}
                >
                  <span className="shrink-0 [perspective:600px]">
                    <span
                      className={cn(
                        "grid size-16 place-items-center rounded-full border-4 border-white transition-[transform,background-color,color] duration-[1200ms] ease-in-out [transform-style:preserve-3d] group-hover:[transform:rotateY(360deg)] group-focus-visible:[transform:rotateY(360deg)] lg:size-[4.5rem]",
                        tones[tone].badge,
                      )}
                    >
                      <Icon aria-hidden className="size-7" strokeWidth={1.7} />
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-extrabold tracking-tight lg:text-[1.375rem]">
                      {title}
                    </span>
                    <span
                      className={cn(
                        "mt-3 block leading-relaxed transition-colors duration-700",
                        tones[tone].body,
                      )}
                    >
                      {body}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </ScrollRise>
      </div>
    </section>
  );
}
