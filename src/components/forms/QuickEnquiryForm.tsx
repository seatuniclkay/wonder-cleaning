"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Controller, useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type * as z from "zod";
import { LoaderCircle } from "lucide-react";
import { services } from "@/content/services";
import { submitQuickEnquiry } from "@/app/actions/enquiry";
import {
  NOT_SURE,
  frequencies,
  limits,
  quickEnquiryFormSchema,
  type EnquiryResult,
} from "@/lib/enquiry/schemas";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "./Dropdown";
import {
  CharCount,
  EmailInput,
  Field,
  FieldError,
  Honeypot,
  NameInput,
  PhoneInput,
  Textarea,
} from "./fields";
import { SubmissionNotice } from "./SubmissionNotice";
import { SuccessDialog } from "./SuccessDialog";

type FormIn = z.input<typeof quickEnquiryFormSchema>;
type FormOut = z.output<typeof quickEnquiryFormSchema>;

const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: NOT_SURE, label: "Not sure yet" },
];
const frequencyOptions = frequencies.map((f) => ({ value: f, label: f }));

/** Compact enquiry form for the closing call-to-action band. */
export function QuickEnquiryForm() {
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [pending, startTransition] = useTransition();
  // First name of the last sender, while the "sent" popup is showing.
  const [sentTo, setSentTo] = useState<string | null>(null);
  // When the visitor first interacted with the form. Measured on the performance clock, so the
  // fill time sent to the server is a duration unaffected by the visitor's system clock.
  const [startedAt, setStartedAt] = useState<number | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<FormIn, unknown, FormOut>({
    resolver: zodResolver(quickEnquiryFormSchema),
    mode: "onSubmit",
    defaultValues: { phone: "", message: "", website: "" },
  });

  const messageLength = (useWatch({ control, name: "message" }) ?? "").length;

  const onSubmit = (values: FormOut) =>
    startTransition(async () => {
      // A bot that never focused a field reports 0 and is treated as automated server-side.
      const fillMs =
        startedAt === null ? 0 : Math.round(performance.now() - startedAt);
      const res = await submitQuickEnquiry({ ...values, fillMs });
      if (res.ok) {
        setSentTo(values.name.split(" ")[0]);
        setResult(null);
        reset({ phone: "", message: "", website: "" });
        setStartedAt(null);
        return;
      }
      setResult(res);
      if (!res.ok && res.reason === "validation") {
        for (const [field, messages] of Object.entries(res.fieldErrors)) {
          if (messages?.[0])
            setError(
              field as FieldPath<FormIn>,
              { message: messages[0] },
              { shouldFocus: true },
            );
        }
      }
    });

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        onFocusCapture={() =>
          startedAt === null && setStartedAt(performance.now())
        }
        noValidate
        className="relative grid gap-5 sm:grid-cols-2"
        aria-label="Quick enquiry"
      >
        <Honeypot {...register("website")} />

        <Field
          id="qe-name"
          label="Full Name"
          hideLabel
          error={errors.name?.message}
        >
          {(d) => (
            <NameInput
              id="qe-name"
              placeholder="Full Name *"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={d}
              {...register("name")}
            />
          )}
        </Field>
        <Field
          id="qe-email"
          label="Email Address"
          hideLabel
          error={errors.email?.message}
        >
          {(d) => (
            <EmailInput
              id="qe-email"
              placeholder="Email Address *"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={d}
              {...register("email")}
            />
          )}
        </Field>

        {(
          [
            {
              name: "service",
              id: "qe-service",
              label: "Service",
              options: serviceOptions,
              placeholder: "Select a Cleaning Service *",
            },
            {
              name: "frequency",
              id: "qe-frequency",
              label: "Cleaning Frequency",
              options: frequencyOptions,
              placeholder: "Cleaning Frequency *",
            },
          ] as const
        ).map((f) => (
          <div key={f.name}>
            <label id={`${f.id}-label`} htmlFor={f.id} className="sr-only">
              {f.label}
            </label>
            <Controller
              control={control}
              name={f.name}
              render={({ field }) => (
                <Dropdown
                  id={f.id}
                  labelledBy={`${f.id}-label`}
                  options={f.options}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder={f.placeholder}
                  invalid={Boolean(errors[f.name])}
                  describedBy={errors[f.name] ? `${f.id}-error` : undefined}
                />
              )}
            />
            <FieldError id={`${f.id}-error`} message={errors[f.name]?.message} />
          </div>
        ))}

        <Field
          id="qe-phone"
          hideLabel
          label="Phone"
          optional
          error={errors.phone?.message}
          className="sm:col-span-2"
        >
          {(d) => (
            <PhoneInput
              id="qe-phone"
              placeholder="Phone Number"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={d}
              {...register("phone")}
            />
          )}
        </Field>

        <Field
          id="qe-message"
          hideLabel
          label="Message"
          optional
          error={errors.message?.message}
          className="sm:col-span-2"
        >
          {(d) => (
            <>
              <Textarea
                id="qe-message"
                rows={3}
                maxLength={limits.quickMessage}
                placeholder="Tell us about your cleaning needs"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={[d, "qe-message-count"]
                  .filter(Boolean)
                  .join(" ")}
                {...register("message")}
                className="min-h-24"
              />
              <CharCount
                id="qe-message-count"
                count={messageLength}
                max={limits.quickMessage}
              />
            </>
          )}
        </Field>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
            <input
              type="checkbox"
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-forest"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby="qe-consent-error"
              {...register("consent")}
            />
            <span>
              We&apos;ll use your details to respond to your inquiry. Read our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-forest underline underline-offset-2"
              >
                Privacy Policy
              </Link>{" "}
              to learn how we handle your information.
            </span>
          </label>
          <FieldError id="qe-consent-error" message={errors.consent?.message} />
        </div>

        {result && !result.ok && result.reason !== "validation" && (
          <div className="sm:col-span-2">
            <SubmissionNotice reason={result.reason} />
          </div>
        )}

        <div className="sm:col-span-2">
          <Button
            type="submit"
            size="lg"
            disabled={pending}
            arrow={!pending}
            icon={
              pending ? (
                <LoaderCircle aria-hidden className="size-4 animate-spin" />
              ) : undefined
            }
            className="w-full"
          >
            {pending ? "Sending…" : "Request a Free Quote"}
          </Button>
        </div>
        <p aria-live="polite" className="sr-only">
          {pending ? "Sending your enquiry" : ""}
        </p>
      </form>
      <SuccessDialog open={sentTo !== null} onClose={() => setSentTo(null)} title={<>Enquiry Sent{sentTo ? `, ${sentTo}` : ""}!</>}>
        <p>Thanks for your enquiry. We&apos;ll be in touch soon with your free, no-obligation quote.</p>
      </SuccessDialog>
    </>
  );
}
