"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Controller, useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type * as z from "zod";
import { LoaderCircle } from "lucide-react";
import { serviceOptions } from "@/content/services";
import { submitContact } from "@/app/actions/enquiry";
import { contactSchema, enquiryTypes, limits, type EnquiryResult } from "@/lib/enquiry/schemas";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "./Dropdown";
import { CharCount, EmailInput, Field, FieldError, Honeypot, NameInput, PhoneInput, Textarea } from "./fields";
import { SubmissionNotice } from "./SubmissionNotice";
import { SuccessDialog } from "./SuccessDialog";

type FormIn = z.input<typeof contactSchema>;
type FormOut = z.output<typeof contactSchema>;

const enquiryTypeOptions = enquiryTypes.map((t) => ({ value: t, label: t }));
const contactServiceOptions = [...serviceOptions, { value: "", label: "Not sure yet" }];

export function ContactForm() {
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [pending, startTransition] = useTransition();
  // First name of the last sender, while the "sent" popup is showing.
  const [sentTo, setSentTo] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    reset,
    formState: { errors },
  } = useForm<FormIn, unknown, FormOut>({
    resolver: zodResolver(contactSchema),
    // Validate on submit, then live as fields are corrected (reValidateMode defaults to onChange).
    mode: "onSubmit",
    defaultValues: { enquiryType: "General question", service: "", phone: "", website: "" },
  });

  const isService = useWatch({ control, name: "enquiryType" }) === "Service enquiry";
  const messageLength = (useWatch({ control, name: "message" }) ?? "").length;

  const onSubmit = (values: FormOut) =>
    startTransition(async () => {
      const res = await submitContact(values);
      if (res.ok) {
        setSentTo(values.name.split(" ")[0]);
        setResult(null);
        reset();
        return;
      }
      setResult(res);
      if (!res.ok && res.reason === "validation") {
        for (const [field, messages] of Object.entries(res.fieldErrors)) {
          if (messages?.[0]) setError(field as FieldPath<FormIn>, { message: messages[0] }, { shouldFocus: true });
        }
      }
    });

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-5 sm:grid-cols-2" aria-label="Contact form">
        <Honeypot {...register("website")} />

        <Field id="c-name" label="Full Name" hideLabel error={errors.name?.message}>
          {(d) => (
            <NameInput
              id="c-name"
              placeholder="Full Name *"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={d}
              {...register("name")}
            />
          )}
        </Field>
        <Field id="c-email" label="Email Address" hideLabel error={errors.email?.message}>
          {(d) => (
            <EmailInput
              id="c-email"
              placeholder="Email Address *"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={d}
              {...register("email")}
            />
          )}
        </Field>
        <Field id="c-phone" label="Phone" hideLabel error={errors.phone?.message}>
          {(d) => (
            <PhoneInput
              id="c-phone"
              placeholder="Phone Number"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={d}
              {...register("phone")}
            />
          )}
        </Field>
        <div>
          <label id="c-type-label" htmlFor="c-type" className="sr-only">
            What&apos;s it about?
          </label>
          <Controller
            control={control}
            name="enquiryType"
            render={({ field }) => (
              <Dropdown
                id="c-type"
                labelledBy="c-type-label"
                options={enquiryTypeOptions}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                invalid={Boolean(errors.enquiryType)}
                describedBy={errors.enquiryType ? "c-type-error" : undefined}
              />
            )}
          />
          <FieldError id="c-type-error" message={errors.enquiryType?.message} />
        </div>
        {isService && (
          <div className="sm:col-span-2">
            <label id="c-service-label" htmlFor="c-service" className="sr-only">
              Which service?
            </label>
            <Controller
              control={control}
              name="service"
              render={({ field }) => (
                <Dropdown
                  id="c-service"
                  labelledBy="c-service-label"
                  options={contactServiceOptions}
                  value={field.value || undefined}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Which service?"
                  invalid={Boolean(errors.service)}
                  describedBy={errors.service ? "c-service-error" : undefined}
                />
              )}
            />
            <FieldError id="c-service-error" message={errors.service?.message} />
          </div>
        )}
        <Field id="c-message" label="Message" hideLabel error={errors.message?.message} className="sm:col-span-2">
          {(d) => (
            <>
              <Textarea
                id="c-message"
                rows={5}
                placeholder="Your Message *"
                maxLength={limits.contactMessage}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={[d, "c-message-count"].filter(Boolean).join(" ")}
                {...register("message")}
              />
              <CharCount id="c-message-count" count={messageLength} max={limits.contactMessage} />
            </>
          )}
        </Field>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
            <input
              type="checkbox"
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-forest"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby="c-consent-error"
              {...register("consent")}
            />
            <span>
              We&apos;ll use your details to respond to your inquiry. Read our{" "}
              <Link href="/privacy-policy" className="font-semibold text-forest underline underline-offset-2">
                Privacy Policy
              </Link>{" "}
              to learn how we handle your information.
            </span>
          </label>
          <FieldError id="c-consent-error" message={errors.consent?.message} />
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
            icon={pending ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : undefined}
          >
            {pending ? "Sending…" : "Send Message"}
          </Button>
        </div>
      </form>
      <SuccessDialog open={sentTo !== null} onClose={() => setSentTo(null)} title={<>Message Sent{sentTo ? `, ${sentTo}` : ""}!</>}>
        <p>Thanks for getting in touch. We&apos;ll reply by email or phone as soon as we can.</p>
      </SuccessDialog>
    </>
  );
}
