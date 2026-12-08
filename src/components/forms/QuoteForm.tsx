"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState, useTransition } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type * as z from "zod";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowLeft, LoaderCircle, Pencil } from "lucide-react";
import { services } from "@/content/services";
import { submitQuote } from "@/app/actions/enquiry";
import {
  contactMethods,
  frequencies,
  limits,
  propertyTypes,
  quoteSchema,
  roomCounts,
  type EnquiryResult,
} from "@/lib/enquiry/schemas";
import { Button } from "@/components/ui/Button";
import { CharCount, ChoiceCard, EmailInput, Field, FieldError, Honeypot, Input, NameInput, PhoneInput, PostcodeInput, Segment, Textarea } from "./fields";
import { SubmissionNotice } from "./SubmissionNotice";
import { SuccessDialog } from "./SuccessDialog";

type FormIn = z.input<typeof quoteSchema>;
type FormOut = z.output<typeof quoteSchema>;

const steps: { title: string; short: string; fields: FieldPath<FormIn>[] }[] = [
  { title: "What Would You Like Cleaned?", short: "Services", fields: ["services", "otherService"] },
  { title: "Tell us about your property", short: "Property", fields: ["propertyType", "bedrooms", "bathrooms", "postcode"] },
  { title: "How often would you like cleaning?", short: "Frequency", fields: ["frequency", "notes"] },
  { title: "How can we reach you?", short: "Your details", fields: ["name", "email", "phone", "contactMethod", "consent"] },
  { title: "Check and send", short: "Review", fields: [] },
];

const frequencyHints: Record<(typeof frequencies)[number], string> = {
  "One-off": "A single clean, such as a deep clean",
  Weekly: "Regular upkeep every week",
  Fortnightly: "Regular upkeep every two weeks",
  Monthly: "A regular monthly clean",
  "Not sure yet": "We'll help you decide",
};

const ease = [0.22, 1, 0.36, 1] as const;

type Props = { defaultService?: string; defaultPostcode?: string };

export function QuoteForm({ defaultService, defaultPostcode }: Props) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [result, setResult] = useState<EnquiryResult | null>(null);
  // First name of the last sender, while the "sent" popup is showing.
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [hasNavigated, setHasNavigated] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    control,
    setError,
    reset,
    formState: { errors },
  } = useForm<FormIn, unknown, FormOut>({
    resolver: zodResolver(quoteSchema),
    // No blur validation: an error appearing on blur shifts the layout under the
    // pointer and swallows the click on "Continue". Steps validate on Continue instead.
    mode: "onSubmit",
    defaultValues: {
      otherService: "",
      services: defaultService && services.some((s) => s.slug === defaultService) ? [defaultService] : [],
      postcode: defaultPostcode?.toUpperCase() ?? "",
      contactMethod: "Either",
      notes: "",
      website: "",
    },
  });

  const values = useWatch({ control });

  // Each step's heading mounts after the previous step animates out; focus it on mount
  // so keyboard and screen-reader users land at the start of the new step.
  const headingRef = useCallback(
    (el: HTMLHeadingElement | null) => {
      if (el && hasNavigated) el.focus({ preventScroll: false });
    },
    [hasNavigated],
  );

  // Choice groups re-validate immediately so a cleared error doesn't shift the layout
  // mid-click when focus later moves to the next group.
  const choice = (name: "services" | "propertyType" | "bedrooms" | "bathrooms" | "frequency" | "contactMethod") =>
    register(name, { onChange: () => void trigger(name) });

  /** Text fields re-validate as you type, but only once they're showing an error. */
  const text = (name: "postcode" | "notes" | "name" | "email" | "phone" | "consent") =>
    register(name, { onChange: () => errors[name] && void trigger(name) });

  // Typing a description can satisfy the "choose a service" rule, so re-check that error as they type.
  const otherService = register("otherService", {
    onChange: () => (errors.services || errors.otherService) && void trigger(["services", "otherService"]),
  });

  const go = (to: number) => {
    setHasNavigated(true);
    setDirection(to > step ? 1 : -1);
    setStep(to);
  };

  const next = async () => {
    const valid = await trigger(steps[step].fields, { shouldFocus: true });
    if (valid) go(step + 1);
  };

  const onSubmit = (values: FormOut) => {
    startTransition(async () => {
      const res = await submitQuote(values);
      if (res.ok) {
        setSentTo(values.name.split(" ")[0]);
        setResult(null);
        reset();
        setHasNavigated(false);
        setDirection(-1);
        setStep(0);
        return;
      }
      setResult(res);
      if (!res.ok && res.reason === "validation") {
        for (const [field, messages] of Object.entries(res.fieldErrors)) {
          if (messages?.[0]) setError(field as FieldPath<FormIn>, { message: messages[0] });
        }
        const firstBad = steps.findIndex((s) => s.fields.some((f) => res.fieldErrors[f]));
        if (firstBad >= 0) go(firstBad);
      }
    });
  };

  const selectedServices = values.services ?? [];
  const propertyType = values.propertyType;
  const stepErrors = steps[step].fields.map((f) => errors[f as keyof typeof errors]?.message).filter(Boolean);

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={(e) => {
          const isTextarea = e.target instanceof HTMLTextAreaElement;
          if (e.key === "Enter" && !isTextarea && step < steps.length - 1) {
            e.preventDefault();
            void next();
          }
        }}
        noValidate
        className="relative"
        aria-labelledby="quote-step-title"
      >
        <Honeypot {...register("website")} />

        {/* Progress */}
        <div className="mb-10">
          <div className="flex items-center justify-between text-sm">
            <p className="font-semibold text-forest">
              Step {step + 1} of {steps.length}
            </p>
            <p className="text-muted">{steps[step].short}</p>
          </div>
          <div
            className="mt-3 h-1 overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-label="Quote progress"
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-valuenow={step + 1}
          >
            <m.div
              className="h-full origin-left rounded-full bg-forest"
              initial={false}
              animate={{ scaleX: (step + 1) / steps.length }}
              transition={{ duration: 0.7, ease }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <m.fieldset
            key={step}
            custom={direction}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.45, ease }}
            className="min-w-0"
          >
            <legend className="contents">
              <h2 id="quote-step-title" ref={headingRef} tabIndex={-1} className="text-h3 text-ink outline-none">
                {steps[step].title}
              </h2>
            </legend>

            {stepErrors.length > 1 && (
              <div role="alert" className="mt-5 rounded-(--radius) border border-red-800/25 bg-red-50 p-4 text-sm text-red-900">
                Please check {stepErrors.length} fields below.
              </div>
            )}

            <div className="mt-7">
              {step === 0 && (
                <div>
                  <p id="services-hint" className="mb-5 text-muted">
                    Select one or more cleaning services below.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2" role="group" aria-describedby="services-hint services-error">
                    {services.map((s) => (
                      <ChoiceCard
                        key={s.slug}
                        type="checkbox"
                        value={s.slug}
                        label={s.name}
                        description={s.summary}
                        aria-invalid={Boolean(errors.services)}
                        media={
                          <span className="relative size-14 shrink-0 overflow-hidden rounded-sm bg-canvas-deep">
                            <Image src={s.image.src} alt="" fill sizes="56px" className="object-cover" />
                          </span>
                        }
                        {...choice("services")}
                      />
                    ))}
                  </div>
                  <FieldError id="services-error" message={errors.services?.message} />
                  <Field
                    id="other-service"
                    label="Something else? Tell us what needs cleaning"
                    optional
                    hint="Describe it in your own words, or use this alongside the services above."
                    error={errors.otherService?.message}
                    className="mt-7"
                  >
                    {(d) => (
                      <Input
                        id="other-service"
                        placeholder="Type what needs cleaning"
                        maxLength={limits.otherService}
                        aria-invalid={Boolean(errors.otherService)}
                        aria-describedby={d}
                        {...otherService}
                      />
                    )}
                  </Field>
                </div>
              )}

              {step === 1 && (
                <div className="grid gap-7">
                  <div>
                    <p className="mb-3 text-[0.9375rem] font-semibold text-ink" id="ptype-label">
                      Property type
                    </p>
                    <div role="radiogroup" aria-labelledby="ptype-label" aria-describedby="ptype-error" className="grid gap-2.5 sm:grid-cols-3">
                      {propertyTypes.map((t) => (
                        <ChoiceCard key={t} type="radio" value={t} label={t} className="py-3.5" {...choice("propertyType")} />
                      ))}
                    </div>
                    <FieldError id="ptype-error" message={errors.propertyType?.message} />
                  </div>

                  {(["bedrooms", "bathrooms"] as const).map((key) => {
                    const label =
                      key === "bedrooms" ? (propertyType === "Office" ? "Rooms" : "Bedrooms") : propertyType === "Office" ? "Toilets / washrooms" : "Bathrooms";
                    return (
                      <div key={key}>
                        <p className="mb-3 text-[0.9375rem] font-semibold text-ink" id={`${key}-label`}>
                          {label}
                        </p>
                        <div role="radiogroup" aria-labelledby={`${key}-label`} aria-describedby={`${key}-error`} className="flex gap-2">
                          {roomCounts.map((n) => (
                            <Segment key={n} value={n} label={n} {...choice(key)} />
                          ))}
                        </div>
                        <FieldError id={`${key}-error`} message={errors[key]?.message} />
                      </div>
                    );
                  })}

                  <Field id="postcode" label="Postcode" error={errors.postcode?.message} hint="So we can confirm we cover your area." className="sm:max-w-xs">
                    {(describedBy) => (
                      <PostcodeInput
                        id="postcode"
                        aria-invalid={Boolean(errors.postcode)}
                        aria-describedby={describedBy}
                        {...text("postcode")}
                      />
                    )}
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-7">
                  <div>
                    <div role="radiogroup" aria-labelledby="quote-step-title" aria-describedby="frequency-error" className="grid gap-2.5 sm:grid-cols-2">
                      {frequencies.map((f) => (
                        <ChoiceCard key={f} type="radio" value={f} label={f} description={frequencyHints[f]} {...choice("frequency")} />
                      ))}
                    </div>
                    <FieldError id="frequency-error" message={errors.frequency?.message} />
                  </div>
                  <Field
                    id="notes"
                    label="Anything we should know?"
                    optional
                    hint="Areas to focus on, access, pets, preferred days — whatever helps."
                    error={errors.notes?.message}
                  >
                    {(describedBy) => (
                      <>
                        <Textarea
                          id="notes"
                          rows={4}
                          maxLength={limits.notes}
                          aria-describedby={[describedBy, "notes-count"].filter(Boolean).join(" ")}
                          aria-invalid={Boolean(errors.notes)}
                          {...text("notes")}
                        />
                        <CharCount id="notes-count" count={(values.notes ?? "").length} max={limits.notes} />
                      </>
                    )}
                  </Field>
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="name" label="Full name" error={errors.name?.message} className="sm:col-span-2">
                    {(d) => <NameInput id="name" aria-invalid={Boolean(errors.name)} aria-describedby={d} {...text("name")} />}
                  </Field>
                  <Field id="email" label="Email" error={errors.email?.message}>
                    {(d) => <EmailInput id="email" aria-invalid={Boolean(errors.email)} aria-describedby={d} {...text("email")} />}
                  </Field>
                  <Field id="phone" label="Phone" error={errors.phone?.message}>
                    {(d) => <PhoneInput id="phone" aria-invalid={Boolean(errors.phone)} aria-describedby={d} {...text("phone")} />}
                  </Field>
                  <div className="sm:col-span-2">
                    <p className="mb-3 text-[0.9375rem] font-semibold text-ink" id="cm-label">
                      Best way to contact you
                    </p>
                    <div role="radiogroup" aria-labelledby="cm-label" className="flex gap-2 sm:max-w-md">
                      {contactMethods.map((c) => (
                        <Segment key={c} value={c} label={c} {...choice("contactMethod")} />
                      ))}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
                      <input
                        type="checkbox"
                        className="mt-0.5 size-5 shrink-0 cursor-pointer accent-forest"
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby="consent-error"
                        {...text("consent")}
                      />
                      <span>
                        We&apos;ll use your details to respond to your inquiry. Read our{" "}
                        <Link href="/privacy-policy" className="font-semibold text-forest underline underline-offset-2">
                          Privacy Policy
                        </Link>{" "}
                        to learn how we handle your information.
                      </span>
                    </label>
                    <FieldError id="consent-error" message={errors.consent?.message} />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <dl className="divide-y divide-line rounded-(--radius) border border-line bg-surface">
                    {[
                      {
                        label: "Services",
                        value: [
                          ...selectedServices.map((slug) => services.find((s) => s.slug === slug)?.name),
                          values.otherService?.trim(),
                        ]
                          .filter(Boolean)
                          .join(", "),
                        step: 0,
                      },
                      {
                        label: "Property",
                        value: `${values.propertyType}, ${values.bedrooms} ${propertyType === "Office" ? "rooms" : "bed"}, ${values.bathrooms} ${propertyType === "Office" ? "washroom" : "bath"} · ${values.postcode?.toUpperCase()}`,
                        step: 1,
                      },
                      { label: "Frequency", value: values.frequency + (values.notes ? ` — “${values.notes}”` : ""), step: 2 },
                      {
                        label: "Contact",
                        value: `${values.name} · ${values.email} · ${values.phone} (prefers ${values.contactMethod?.toLowerCase()})`,
                        step: 3,
                      },
                    ].map((row) => (
                      <div key={row.label} className="flex items-start gap-4 p-4 sm:p-5">
                        <dt className="text-label w-24 shrink-0 pt-1 text-muted">{row.label}</dt>
                        <dd className="min-w-0 flex-1 break-words text-ink-soft">{row.value}</dd>
                        <button
                          type="button"
                          onClick={() => go(row.step)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm font-semibold text-forest hover:underline"
                          aria-label={`Edit ${row.label.toLowerCase()}`}
                        >
                          <Pencil aria-hidden className="size-3.5" /> Edit
                        </button>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 text-sm text-muted">
                    Sending this request doesn&apos;t commit you to anything. We&apos;ll get back to you with a free quote.
                  </p>
                  {result && !result.ok && result.reason !== "validation" && (
                    <div className="mt-5">
                      <SubmissionNotice reason={result.reason} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </m.fieldset>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-6">
          {step > 0 ? (
            <Button variant="secondary" onClick={() => go(step - 1)} icon={<ArrowLeft aria-hidden className="size-4" />} disabled={pending}>
              Back
            </Button>
          ) : (
            <span />
          )}
          {step < steps.length - 1 ? (
            // Distinct keys stop React reusing this DOM node as the submit button mid-click.
            <Button key="next" onClick={next} arrow>
              Continue
            </Button>
          ) : (
            <Button
              key="submit"
              type="submit"
              size="lg"
              disabled={pending}
              icon={pending ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : undefined}
              arrow={!pending}
            >
              {pending ? "Sending…" : "Send Quote Request"}
            </Button>
          )}
        </div>
        <p aria-live="polite" className="sr-only">
          {pending ? "Sending your quote request" : ""}
        </p>
      </form>
      <SuccessDialog open={sentTo !== null} onClose={() => setSentTo(null)} title={<>Thank You{sentTo ? `, ${sentTo}` : ""}!</>}>
        <p>Your quote request is with us. We&apos;ll be in touch to talk through your cleaning plan and your free quote.</p>
      </SuccessDialog>
    </>
  );
}
