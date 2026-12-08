import * as z from "zod";
import { services } from "@/content/services";
import { limits } from "./limits";

export { limits } from "./limits";

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

// Lenient UK postcode check: accepts with or without the space, any case.
const ukPostcode = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const ukPhone = /^(?:\+44\s?|0)(?:\d\s?){9,10}$/;

const tooLong = (max: number) => `Please keep this under ${max} characters`;

const name = z
  .string()
  .trim()
  .min(2, "Please enter your name")
  .max(limits.name, tooLong(limits.name))
  // Letters (any language), spaces, hyphens, apostrophes and full stops, e.g. "Mary-Jane O'Neill".
  .regex(/^\p{L}[\p{L}\s'’.-]*$/u, "Please use letters only in your name");
const email = z
  .email("Please enter a valid email address")
  .max(limits.email, tooLong(limits.email));
const phone = z
  .string()
  .trim()
  .max(limits.phone, "Please enter a valid UK phone number")
  .regex(ukPhone, "Please enter a valid UK phone number");
const consent = z.literal(true, {
  error: "Please confirm so we can reply to you",
});
/** Hidden honeypot field — real users leave it empty. */
const website = z.string().max(200).optional();

export const propertyTypes = [
  "Flat / apartment",
  "House",
  "Bungalow",
  "Office",
  "Other",
] as const;
export const roomCounts = ["1", "2", "3", "4", "5+"] as const;
export const frequencies = [
  "One-off",
  "Weekly",
  "Fortnightly",
  "Monthly",
  "Not sure yet",
] as const;
export const contactMethods = ["Phone", "Email", "Either"] as const;

export const quoteSchema = z
  .object({
    services: z.array(z.enum(serviceSlugs)),
    /** Free-text alternative (or addition) to the service checkboxes. */
    otherService: z
      .string()
      .trim()
      .max(limits.otherService, tooLong(limits.otherService))
      .optional(),
    propertyType: z.enum(propertyTypes, { error: "Choose a property type" }),
    bedrooms: z.enum(roomCounts, { error: "Choose the number of bedrooms" }),
    bathrooms: z.enum(roomCounts, { error: "Choose the number of bathrooms" }),
    postcode: z
      .string()
      .trim()
      .max(limits.postcode, "Please enter a valid UK postcode")
      .regex(ukPostcode, "Please enter a valid UK postcode"),
    frequency: z.enum(frequencies, {
      error: "Choose how often you'd like cleaning",
    }),
    notes: z
      .string()
      .trim()
      .max(limits.notes, tooLong(limits.notes))
      .optional(),
    name,
    email,
    phone,
    contactMethod: z.enum(contactMethods),
    consent,
    website,
  })
  .refine((d) => d.services.length > 0 || Boolean(d.otherService), {
    path: ["services"],
    message: "Choose a service or tell us what needs cleaning",
    // Run even while later steps are still empty (Zod skips object refinements after
    // other issues by default); only the two fields this check reads need to be valid.
    when: (payload) =>
      !payload.issues.some((issue) => issue.path?.[0] === "services" || issue.path?.[0] === "otherService"),
  });

export type QuoteInput = z.infer<typeof quoteSchema>;

export const enquiryTypes = [
  "General question",
  "Service enquiry",
  "Feedback",
] as const;

export const contactSchema = z.object({
  name,
  email,
  phone: z.union([phone, z.literal("")]).optional(),
  enquiryType: z.enum(enquiryTypes),
  service: z.union([z.enum(serviceSlugs), z.literal("")]).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters)")
    .max(limits.contactMessage, tooLong(limits.contactMessage)),
  consent,
  website,
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Short enquiry form in the closing call-to-action band. */
export const NOT_SURE = "not-sure";
export const quickEnquirySchema = z.object({
  name,
  email,
  phone: z.union([phone, z.literal("")]).optional(),
  service: z.enum([...serviceSlugs, NOT_SURE], { error: "Choose a service" }),
  frequency: z.enum(frequencies, { error: "Choose how often" }),
  message: z.string().trim().max(limits.quickMessage, tooLong(limits.quickMessage)).optional(),
  consent,
  website,
  /**
   * How long the visitor spent on the form (ms), measured on their device as a duration so
   * clock differences between visitor and server can't matter. Instant submissions are bots.
   */
  fillMs: z.number().int().nonnegative().max(1_000_000_000),
});

export type QuickEnquiryInput = z.infer<typeof quickEnquirySchema>;

/** What the visitor fills in; `fillMs` is added at submit time. */
export const quickEnquiryFormSchema = quickEnquirySchema.omit({ fillMs: true });

export type FieldErrors = Record<string, string[] | undefined>;

export type EnquiryResult =
  | { ok: true }
  | { ok: false; reason: "validation"; fieldErrors: FieldErrors }
  | { ok: false; reason: DeliveryFailure };

/** Why a valid enquiry could not be sent; each has a visitor-facing message in SubmissionNotice. */
export type DeliveryFailure = "not-configured" | "delivery-failed" | "rate-limited";
