"use server";

import { headers } from "next/headers";
import * as z from "zod";
import { deliverEnquiry } from "@/lib/enquiry/deliver";
import type { Enquiry } from "@/lib/enquiry/email";
import { isRateLimited } from "@/lib/enquiry/rateLimit";
import { contactSchema, quickEnquirySchema, quoteSchema, type EnquiryResult } from "@/lib/enquiry/schemas";

async function clientKey() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

type FormOnly = "website" | "consent" | "fillMs";

/** Drops the form-only fields (honeypot, consent tick, fill timer) before the data is emailed. */
function formFieldsRemoved<T extends { website?: string; consent: true; fillMs?: number }>(data: T): Omit<T, FormOnly> {
  const copy: Partial<T> = { ...data };
  delete copy.website;
  delete copy.consent;
  delete copy.fillMs;
  return copy as Omit<T, FormOnly>;
}

/** Humans need a few seconds to fill in a form; bots submit almost instantly. */
const MIN_FILL_MS = 3_000;

async function send(enquiry: Enquiry): Promise<EnquiryResult> {
  try {
    if (isRateLimited(`${enquiry.type}:${await clientKey()}`)) {
      console.warn(`[enquiry] ${enquiry.type} rate-limited`);
      return { ok: false, reason: "rate-limited" };
    }
    const status = await deliverEnquiry(enquiry);
    if (status === "sent") return { ok: true };
    return { ok: false, reason: status === "not-configured" ? "not-configured" : "delivery-failed" };
  } catch (error) {
    // Last-resort guard: an unexpected bug must never surface as a crashed form.
    console.error("[enquiry] unexpected error", error);
    return { ok: false, reason: "delivery-failed" };
  }
}

const invalid = (error: z.ZodError): EnquiryResult => ({
  ok: false,
  reason: "validation",
  fieldErrors: z.flattenError(error).fieldErrors,
});

export async function submitQuote(input: unknown): Promise<EnquiryResult> {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  // Honeypot filled in: pretend success so bots don't retry.
  if (parsed.data.website) return { ok: true };
  return send({ type: "quote", data: formFieldsRemoved(parsed.data), submittedAt: new Date() });
}

export async function submitContact(input: unknown): Promise<EnquiryResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  if (parsed.data.website) return { ok: true };
  return send({ type: "contact", data: formFieldsRemoved(parsed.data), submittedAt: new Date() });
}

export async function submitQuickEnquiry(input: unknown): Promise<EnquiryResult> {
  const parsed = quickEnquirySchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  // Honeypot or too-fast submission: pretend success so bots learn nothing.
  if (parsed.data.website || parsed.data.fillMs < MIN_FILL_MS) return { ok: true };
  return send({ type: "quick", data: formFieldsRemoved(parsed.data), submittedAt: new Date() });
}
