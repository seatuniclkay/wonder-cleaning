import Image from "next/image";
import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import type { SiteImage } from "@/content/images";
import { ImageReveal, Reveal } from "./Reveal";

type Props = {
  image: SiteImage;
  /** Card heading; wrap the accent words in a `text-forest` span. Leave out for the photo alone. */
  title?: ReactNode;
  body?: ReactNode;
};

/** Rounded photo, optionally with a white card overlapping its bottom-left corner. */
export function ImageWithBadge({ image, title, body }: Props) {
  return (
    <div className={title ? "relative pb-10 sm:pb-12" : "relative"}>
      <ImageReveal className="relative aspect-[16/11] overflow-hidden rounded-(--radius-lg)">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1320px) 640px, (min-width: 1024px) 50vw, 100vw"
          className="image-parallax object-cover"
        />
      </ImageReveal>
      {title && (
        <Reveal
          delay={0.2}
          className="absolute bottom-0 left-4 max-w-[19rem] rounded-(--radius-lg) bg-surface p-5 shadow-[0_24px_44px_-24px_rgba(20,45,59,0.5)] sm:left-8 sm:p-6"
        >
          <h3 className="flex items-center gap-3 font-display text-lg font-extrabold text-ink">
            <CheckCircle2 aria-hidden className="size-6 shrink-0 text-forest" strokeWidth={2} />
            <span>{title}</span>
          </h3>
          {body && <p className="mt-2 text-sm text-muted">{body}</p>}
        </Reveal>
      )}
    </div>
  );
}
