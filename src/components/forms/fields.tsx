import { forwardRef, type ComponentProps, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { cleanEmail, cleanName, cleanPhone, cleanPostcode, limits } from "@/lib/enquiry/limits";

const inputBase =
  "block w-full rounded-(--radius) border bg-surface px-4 py-3.5 text-base text-ink transition-colors placeholder:text-muted/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 aria-[invalid=true]:border-red-700";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-red-800">
      {message}
    </p>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  hideLabel?: boolean;
  children: (describedBy: string | undefined) => ReactNode;
  className?: string;
};

/** Label + control + hint + error, with aria wiring handled once. */
export function Field({ id, label, error, hint, optional, hideLabel, children, className }: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "mb-2 flex items-baseline justify-between gap-3 text-[0.9375rem] font-semibold text-ink"}>
        {label}
        {optional && <span className="text-sm font-normal text-muted">Optional</span>}
      </label>
      {children(describedBy)}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

type InputProps = ComponentProps<"input"> & {
  /** Strips disallowed characters as they're typed or pasted, before the form sees the value. */
  sanitize?: (value: string) => string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ className, sanitize, onChange, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(inputBase, "border-line-strong", className)}
      onChange={(e) => {
        if (sanitize) {
          const cleaned = sanitize(e.target.value);
          if (cleaned !== e.target.value) e.target.value = cleaned;
        }
        onChange?.(e);
      }}
      {...props}
    />
  );
});

type PresetProps = Omit<InputProps, "type" | "sanitize">;

/** Letters, spaces, apostrophes, hyphens and full stops only. */
export const NameInput = forwardRef<HTMLInputElement, PresetProps>(function NameInput(props, ref) {
  return <Input ref={ref} autoComplete="name" maxLength={limits.name} sanitize={cleanName} {...props} />;
});

/** No spaces allowed. */
export const EmailInput = forwardRef<HTMLInputElement, PresetProps>(function EmailInput(props, ref) {
  return <Input ref={ref} type="email" autoComplete="email" maxLength={limits.email} sanitize={cleanEmail} {...props} />;
});

/** Digits, spaces and a leading "+" only. */
export const PhoneInput = forwardRef<HTMLInputElement, PresetProps>(function PhoneInput(props, ref) {
  return (
    <Input ref={ref} type="tel" inputMode="tel" autoComplete="tel" maxLength={limits.phone} sanitize={cleanPhone} {...props} />
  );
});

/** Letters, digits and a space, in capitals. */
export const PostcodeInput = forwardRef<HTMLInputElement, PresetProps>(function PostcodeInput(props, ref) {
  return <Input ref={ref} autoComplete="postal-code" maxLength={limits.postcode} sanitize={cleanPostcode} {...props} />;
});

/** Live "used / max" character count shown under a textarea. */
export function CharCount({ id, count, max }: { id: string; count: number; max: number }) {
  return (
    <p id={id} aria-live="polite" className={cn("mt-1.5 text-right text-xs", count >= max ? "text-red-800" : "text-muted")}>
      {count}/{max}
    </p>
  );
}

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentProps<"textarea">>(function Textarea(
  { className, ...props },
  ref,
) {
  return <textarea ref={ref} className={cn(inputBase, "min-h-32 resize-y border-line-strong", className)} {...props} />;
});

type ChoiceProps = Omit<ComponentProps<"input">, "type"> & {
  type: "checkbox" | "radio";
  label: string;
  description?: string;
  media?: ReactNode;
};

/** Large selectable card backed by a real checkbox/radio input. */
export const ChoiceCard = forwardRef<HTMLInputElement, ChoiceProps>(function ChoiceCard(
  { type, label, description, media, className, ...props },
  ref,
) {
  return (
    <label
      className={cn(
        "group relative flex cursor-pointer items-center gap-4 rounded-(--radius) border border-line-strong bg-surface p-4 transition-colors hover:border-forest/60 has-checked:border-forest has-checked:bg-sage has-focus-visible:ring-2 has-focus-visible:ring-forest/30",
        className,
      )}
    >
      <input ref={ref} type={type} className="peer sr-only" {...props} />
      {media}
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-ink">{label}</span>
        {description && <span className="mt-0.5 block text-sm text-muted">{description}</span>}
      </span>
      <span
        aria-hidden
        className={cn(
          "grid size-6 shrink-0 place-items-center border border-line-strong bg-surface text-transparent transition-colors peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white",
          type === "radio" ? "rounded-full" : "rounded-sm",
        )}
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
    </label>
  );
});

/** Compact segmented radio pill used for small numeric choices. */
export const Segment = forwardRef<HTMLInputElement, Omit<ComponentProps<"input">, "type"> & { label: string }>(
  function Segment({ label, className, ...props }, ref) {
    return (
      <label className={cn("relative flex-1", className)}>
        <input ref={ref} type="radio" className="peer sr-only" {...props} />
        <span className="flex min-h-12 cursor-pointer items-center justify-center rounded-(--radius) border border-line-strong bg-surface font-semibold text-ink-soft transition-colors peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-forest/30 hover:border-forest/60">
          {label}
        </span>
      </label>
    );
  },
);

/** Off-screen field that only bots fill in. */
export function Honeypot(props: ComponentProps<"input">) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}
