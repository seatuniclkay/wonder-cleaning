import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** Facebook "f" glyph (brand mark, not in Lucide). */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 320 512" fill="currentColor" className={className}>
      <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
    </svg>
  );
}

/** Round social buttons: a teal fill grows from the centre on hover while the icon turns white. */
export function SocialLinks({ light = false }: { light?: boolean }) {
  return (
    <div className="flex gap-2">
      {site.social.map((s) => (
        <a
          key={s.href}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${site.name} on ${s.label} (opens in a new tab)`}
          className={cn(
            "group relative isolate grid size-11 place-items-center overflow-hidden rounded-full border transition-[border-color,color,transform,box-shadow] duration-500 ease-(--ease-out-soft) hover:-translate-y-1 hover:border-leaf hover:text-white hover:shadow-[0_10px_24px_-8px_rgba(33,166,161,0.7)] focus-visible:-translate-y-1 focus-visible:border-leaf focus-visible:text-white",
            "before:absolute before:inset-0 before:-z-10 before:scale-0 before:rounded-full before:bg-leaf before:transition-transform before:duration-500 before:ease-(--ease-out-soft) hover:before:scale-100 focus-visible:before:scale-100",
            light ? "border-white/25 bg-white/5 text-white" : "border-line bg-white/70 text-forest",
          )}
        >
          <FacebookIcon
            className="size-[17px] transition-transform duration-500 ease-(--ease-out-soft) group-hover:scale-110 group-hover:-rotate-8"
          />
        </a>
      ))}
    </div>
  );
}
