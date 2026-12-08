import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "light" | "outline-light" | "text";
type Size = "md" | "lg";

const base =
  "group/btn font-display inline-flex items-center justify-center gap-2.5 whitespace-nowrap transition-[background-color,color,border-color,transform] duration-500 ease-(--ease-out-soft) active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  // Primary is used for the quote calls to action, so it gets the heaviest weight.
  primary: "bg-forest font-extrabold text-white hover:bg-forest-800 hover:text-white rounded-full",
  secondary:
    "border border-forest bg-forest font-semibold text-white hover:border-forest-800 hover:bg-forest-800 hover:text-white rounded-full",
  light: "bg-cream font-semibold text-forest-950 hover:bg-white rounded-full",
  "outline-light":
    "border border-white/35 font-semibold text-white hover:border-white hover:bg-white/10 rounded-full",
  text: "font-semibold text-forest hover:text-forest-900 underline-offset-[6px] decoration-1 hover:underline",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-13 px-7 text-base",
};

type Common = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

function Inner({
  children,
  arrow,
  icon,
}: Pick<Common, "children" | "arrow" | "icon">) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-500 ease-(--ease-out-soft) group-hover/btn:translate-x-1"
        />
      )}
    </>
  );
}

const classes = (variant: Variant, size: Size, className?: string) =>
  cn(base, variants[variant], variant !== "text" && sizes[size], className);

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  arrow,
  icon,
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const isExternal =
    typeof href === "string" && /^(tel:|mailto:|https?:)/.test(href);
  const cls = classes(variant, size, className);
  if (isExternal) {
    return (
      <a
        href={href as string}
        className={cls}
        {...(rest as ComponentProps<"a">)}
      >
        <Inner arrow={arrow} icon={icon}>
          {children}
        </Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  arrow,
  icon,
  className,
  children,
  type = "button",
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={classes(variant, size, className)} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
