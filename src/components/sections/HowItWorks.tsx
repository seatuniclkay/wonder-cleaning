import Image from "next/image";
import type { ReactNode } from "react";
import { MessageSquare, CalendarDays, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const steps = [
  {
    title: "Tell Us What You Need",
    body: "Share your cleaning requirements, property details and preferred schedule.",
    icon: MessageSquare,
  },
  {
    title: "Get Your Quote",
    body: "Receive a free, no-obligation quote for your cleaning service.",
    icon: CalendarDays,
  },
  {
    title: "Book & Enjoy a Cleaner Space",
    body: "Confirm a convenient appointment and let our team take care of the cleaning.",
    icon: Sparkles,
  },
];

export function HowItWorks({
  className,
  title,
}: {
  className?: string;
  title?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="process-title"
      className={cn("section-y bg-canvas", className)}
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal className="min-w-0 max-lg:text-center">
          <h2 id="process-title" className="text-h2">
            {title ?? (
              <>
                How It <span className="text-forest">Works</span>
              </>
            )}
          </h2>
          <p className="mt-5 max-w-lg text-ink-soft max-lg:mx-auto">
            Getting your space professionally cleaned is simple. Follow these
            easy steps to arrange a cleaning service that suits your needs.
          </p>
          <div className="relative mt-8 aspect-[5/3] overflow-hidden rounded-[1.5rem]">
            <Image
              src="/images/stock/cleaned.jpg"
              alt="A freshly cleaned space"
              fill
              sizes="(min-width: 1320px) 560px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <ol className="divide-y divide-line">
            {steps.map(({ title, body, icon: Icon }, index) => (
              <Reveal
                key={title}
                as="li"
                delay={index * 0.08}
                className="flex items-start gap-4 py-7 first:pt-0 sm:gap-6"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sage text-forest sm:size-16">
                  <Icon
                    aria-hidden
                    className="size-6 sm:size-7"
                    strokeWidth={1.6}
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-md text-muted">{body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="mt-2 max-lg:text-center">
            <ButtonLink href="/get-a-quote">Get a Free Quote</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
