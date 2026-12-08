import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

/** Trimmed web copy of public/images/logo.png (transparent background, works on light and dark). */
const LOGO_SRC = "/images/logo-web.png";

// Intrinsic width/height are set to the largest size each variant displays at.
const sizes = {
  md: { width: 121, height: 64, className: "h-14 w-auto lg:h-16" },
  lg: { width: 152, height: 80, className: "h-20 w-auto" },
} as const;

export function Logo({ size = "md", className }: { size?: keyof typeof sizes; className?: string }) {
  const s = sizes[size];
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center rounded-sm", className)}>
      <Image
        src={LOGO_SRC}
        alt={site.name}
        width={s.width}
        height={s.height}
        loading="eager"
        className={s.className}
      />
      <span className="sr-only">, home</span>
    </Link>
  );
}
