import Image from "next/image";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  Bath,
  BedDouble,
  Blinds,
  BrushCleaning,
  CookingPot,
  DoorOpen,
  House,
  Sofa,
  Sparkles,
  Trees,
  type LucideIcon,
} from "lucide-react";
import { serviceHref, type Service } from "@/content/services";
import { cn } from "@/lib/cn";

type CardProps = {
  service: Service;
  aspect?: string;
  sizes: string;
  className?: string;
  headingLevel?: "h3" | "h2";
};

const icons = {
  kitchen: CookingPot,
  bath: Bath,
  living: Sofa,
  upholstery: Armchair,
  carpet: BrushCleaning,
  hallway: DoorOpen,
  bedroom: BedDouble,
  window: Blinds,
  garden: Trees,
  domestic: House,
  default: Sparkles,
} satisfies Record<string, LucideIcon>;

const iconKey = (name: string) =>
  (Object.keys(icons) as (keyof typeof icons)[]).find((key) => name.toLowerCase().includes(key)) ?? "default";

/** Image-led card; the whole card is one link. */
export function ServiceCard({
  service,
  aspect = "aspect-[4/3]",
  sizes,
  className,
  headingLevel: H = "h3",
}: CardProps) {
  const Icon = icons[iconKey(service.name)];
  return (
    <Link
      href={serviceHref(service.slug)}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-(--radius-lg) border border-line bg-surface transition-[transform,border-color,box-shadow] duration-700 ease-(--ease-out-soft) hover:-translate-y-2 hover:border-forest hover:shadow-[0_28px_50px_-30px_rgba(20,45,59,0.55)] focus-visible:-translate-y-2",
        // Accent bar sweeps across the top edge on hover.
        "before:absolute before:inset-x-0 before:top-0 before:z-20 before:h-1 before:origin-left before:scale-x-0 before:bg-forest before:transition-transform before:duration-700 hover:before:scale-x-100",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden bg-canvas-deep", aspect)}>
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.6s] ease-(--ease-out-soft) group-hover:scale-[1.08]"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />
      </div>

      <div className="relative flex flex-1 flex-col items-start gap-4 px-5 pt-10 pb-5 sm:gap-5 sm:px-6 sm:pb-6">
        {/* Icon badge straddles the image edge and flips on hover. */}
        <span aria-hidden className="absolute -top-8 left-6 [perspective:600px]">
          <span className="grid size-16 place-items-center rounded-full border-4 border-surface bg-forest text-white shadow-[0_10px_24px_-12px_rgba(20,45,59,0.6)] transition-[transform,background-color] duration-[1200ms] ease-in-out [transform-style:preserve-3d] group-hover:bg-ink group-hover:[transform:rotateY(360deg)]">
            <Icon className="size-7" strokeWidth={1.7} />
          </span>
        </span>

        <div className="flex-1">
          <H className="text-h3 text-ink transition-colors duration-500 group-hover:text-forest">{service.name}</H>
          <span
            aria-hidden
            className="mt-3 block h-[3px] w-10 rounded-full bg-mint transition-[width,background-color] duration-700 group-hover:w-20 group-hover:bg-forest"
          />
          <p className="mt-4 max-w-md text-muted">{service.summary}</p>
        </div>

        <span
          aria-hidden
          className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-forest px-5 text-sm font-bold text-forest transition-colors duration-500 group-hover:bg-forest/10 group-focus-visible:bg-forest/10"
        >
          Learn More
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/** Compact row used for secondary service lists. */
export function ServiceRow({ service }: { service: Service }) {
  return (
    <Link
      href={serviceHref(service.slug)}
      className="group grid grid-cols-[1fr_auto] items-center gap-4 border-t border-line py-6 sm:grid-cols-[1fr_9rem_auto] sm:gap-6 lg:py-7"
    >
      <span>
        <span className="text-h3 block text-ink transition-colors group-hover:text-forest">
          {service.name}
        </span>
        <span className="mt-1 block text-muted">{service.summary}</span>
      </span>
      <span className="relative hidden aspect-[3/2] overflow-hidden rounded-(--radius) bg-canvas-deep sm:block">
        <Image
          src={service.image.src}
          alt=""
          fill
          sizes="144px"
          className="object-cover transition-transform duration-1000 ease-(--ease-out-soft) group-hover:scale-110"
        />
      </span>
      <ArrowRight
        aria-hidden
        className="size-5 text-forest transition-transform duration-500 group-hover:translate-x-1"
      />
    </Link>
  );
}
