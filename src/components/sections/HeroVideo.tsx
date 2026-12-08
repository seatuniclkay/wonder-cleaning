"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { useReducedMotionPreference } from "@/components/motion/useReducedMotionPreference";
import { cn } from "@/lib/cn";

// Played in order, then repeated. Lighter 1080p clips sit between the heavier 4K ones.
const videos = [
  { src: "/videos/cleaning_floor_hero.mp4", poster: "/videos/cleaning-floor-hero-poster.jpg" },
  { src: "/videos/0_Cleaning_Kitchen_1920x1080.mp4", poster: "/videos/cleaning-kitchen-poster.jpg" },
  { src: "/videos/0_Housekeeping_Hotel_3840x2160.mp4", poster: "/videos/housekeeping-hotel-poster.jpg" },
  { src: "/videos/garden_cleaning.mp4", poster: "/videos/garden-cleaning-poster.jpg" },
];

/*
 * Several source files are 4K and 30–45 MB, so phones and data-saver connections get the
 * still poster instead. Lower this breakpoint once smaller mobile encodes are available.
 */
const VIDEO_QUERY = "(min-width: 768px)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(VIDEO_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const canUseVideo = () => {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return window.matchMedia(VIDEO_QUERY).matches && !saveData;
};

/** Decorative background: the videos play in turn with a crossfade. The heading and links stay put. */
export function HeroVideo() {
  const ref = useRef<HTMLDivElement>(null);
  const players = useRef<(HTMLVideoElement | null)[]>([]);
  const visible = useInView(ref);
  const reducedMotion = useReducedMotionPreference();
  const videoAllowed = useSyncExternalStore(subscribe, canUseVideo, () => false);
  const [active, setActive] = useState(0);
  // Only the playing video and the one after it are ever downloaded; the next starts once
  // the current one is actually playing, so it never competes with the first paint.
  const [warm, setWarm] = useState(false);
  const nextIndex = (active + 1) % videos.length;
  const [tabVisible, setTabVisible] = useState(true);

  const showVideo = videoAllowed && !reducedMotion;
  const playing = showVideo && visible && tabVisible;

  useEffect(() => {
    const update = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const video = players.current[active];
    if (!video) return;
    if (playing) video.play().catch(() => {});
    else video.pause();
  }, [active, playing, showVideo]);

  const playNext = () => {
    const nextVideo = players.current[nextIndex];
    if (nextVideo) nextVideo.currentTime = 0;
    setWarm(false);
    setActive(nextIndex);
  };

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <div className="hero-background absolute inset-0 overflow-hidden">
        {/* Poster: instant first paint, and the only layer on phones or with reduced motion. */}
        <Image
          src={videos[0].poster}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
        {showVideo &&
          videos.map((video, index) => (
            <video
              key={video.src}
              ref={(el) => {
                players.current[index] = el;
              }}
              src={video.src}
              poster={video.poster}
              muted
              playsInline
              disablePictureInPicture
              preload={index === active || (warm && index === nextIndex) ? "auto" : "none"}
              onPlaying={() => setWarm(true)}
              onEnded={playNext}
              className={cn(
                "hero-slide absolute inset-0 size-full object-cover",
                active === index ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        <div className="hero-overlay absolute inset-0" />
      </div>
    </div>
  );
}
