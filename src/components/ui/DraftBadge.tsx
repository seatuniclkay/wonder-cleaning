import { cn } from "@/lib/cn";

/** Visible marker for unverified content. Only ever rendered when drafts are enabled. */
export function DraftBadge({ className, children = "Draft — needs client confirmation" }: { className?: string; children?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-dashed border-amber-600 bg-amber-50 px-2 py-1 text-[0.6875rem] font-semibold tracking-wide text-amber-800 uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
