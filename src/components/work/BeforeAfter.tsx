"use client";

import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useInView } from "motion/react";
import { MoveHorizontal } from "lucide-react";
import type { SiteImage } from "@/content/images";
import { cn } from "@/lib/cn";

type Props = {
  before: SiteImage;
  after: SiteImage;
  label: string;
  sizes: string;
  className?: string;
  frameClassName?: string;
  imageClassName?: string;
};
const clamp = (n: number) => Math.min(100, Math.max(0, n));

export function BeforeAfter({
  before,
  after,
  label,
  sizes,
  className,
  frameClassName = "aspect-[4/5]",
  imageClassName,
}: Props) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  // Explicit proximity loading also works when an ancestor is animating a clip mask.
  const nearViewport = useInView(frameRef, { once: true, margin: "400px" });
  const sliderRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<number | null>(null);

  const moveTo = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (rect?.width) setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerRef.current = event.pointerId;
    sliderRef.current?.focus({ preventScroll: true });
    setDragging(true);
    moveTo(event.clientX);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerId === pointerRef.current) moveTo(event.clientX);
  };
  const stop = () => {
    pointerRef.current = null;
    setDragging(false);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    const next: Record<string, number> = {
      ArrowLeft: pos - step,
      ArrowDown: pos - step,
      ArrowRight: pos + step,
      ArrowUp: pos + step,
      Home: 0,
      End: 100,
    };
    if (event.key in next) {
      event.preventDefault();
      setPos(clamp(next[event.key]));
    }
  };

  return (
    <figure className={className} aria-label={label}>
      <div
        ref={frameRef}
        data-comparison
        className={cn(
          "relative touch-pan-y overflow-hidden bg-canvas-deep select-none",
          frameClassName,
          dragging ? "cursor-grabbing" : "cursor-ew-resize",
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stop}
        onPointerCancel={stop}
        onLostPointerCapture={stop}
      >
        <Image
          src={after.src}
          alt={after.alt}
          fill
          sizes={sizes}
          loading={nearViewport ? "eager" : "lazy"}
          draggable={false}
          className={cn("object-cover", imageClassName)}
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={before.src}
            alt={before.alt}
            fill
            sizes={sizes}
            loading={nearViewport ? "eager" : "lazy"}
            draggable={false}
            className={cn("object-cover", imageClassName)}
          />
        </div>
        <span className="pointer-events-none absolute top-4 left-4 bg-ink px-4 py-2 font-display text-xs font-bold tracking-widest text-white uppercase sm:top-6 sm:left-6 sm:text-sm">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 bg-leaf px-4 py-2 font-display text-xs font-bold tracking-widest text-ink uppercase sm:top-6 sm:right-6 sm:text-sm">
          After
        </span>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ transform: `translateX(${pos}%)` }}
        >
          <div className="h-full w-0.5 -translate-x-1/2 bg-white" />
        </div>
        <div
          ref={sliderRef}
          role="slider"
          tabIndex={0}
          aria-label={`${label}: drag to compare before and after`}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% showing before`}
          onKeyDown={onKeyDown}
          className="absolute top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-leaf text-ink shadow-lg focus-visible:outline-ink"
          style={{ left: `clamp(30px, ${pos}%, calc(100% - 30px))` }}
        >
          <MoveHorizontal aria-hidden className="size-6" />
        </div>
      </div>
    </figure>
  );
}
