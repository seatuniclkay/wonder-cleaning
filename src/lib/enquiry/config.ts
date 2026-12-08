import "server-only";
import * as z from "zod";

/** Accepts "name@example.com" or "Display Name <name@example.com>". */
const mailbox = z
  .string()
  .trim()
  .refine((v) => z.email().safeParse(v.match(/<([^>]+)>\s*$/)?.[1] ?? v).success, "must be an email address");

const emailList = z
  .string()
  .trim()
  .transform((v) => v.split(",").map((e) => e.trim()).filter(Boolean))
  .pipe(z.array(z.email("must be a comma-separated list of email addresses")));

// Blank values in .env arrive as "", so treat them as missing.
const required = z.string().trim().min(1, "is required");

const envSchema = z.object({
  SMTP_HOST: required,
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_SECURE: z.enum(["true", "false"]).default("false").transform((v) => v === "true"),
  SMTP_USER: required,
  SMTP_PASS: required,
  MAIL_FROM: required.pipe(mailbox),
  MAIL_TO: z.preprocess((v) => v || "info@wondercleaning.co.uk", emailList).pipe(z.array(z.email()).min(1)),
  MAIL_CC: z.preprocess((v) => (v === "" ? undefined : v), emailList.optional()),
}).superRefine((env, ctx) => {
  // A mismatched port/SSL pair hangs or fails with a cryptic TLS error, so catch it up front.
  if (env.SMTP_PORT === 465 && !env.SMTP_SECURE)
    ctx.addIssue({ code: "custom", path: ["SMTP_SECURE"], message: "must be true when SMTP_PORT is 465" });
  if (env.SMTP_PORT === 587 && env.SMTP_SECURE)
    ctx.addIssue({ code: "custom", path: ["SMTP_SECURE"], message: "must be false when SMTP_PORT is 587" });
  // Titan only lets a mailbox send as itself.
  const fromAddress = (env.MAIL_FROM.match(/<([^>]+)>\s*$/)?.[1] ?? env.MAIL_FROM).trim().toLowerCase();
  if (/titan\.email$/i.test(env.SMTP_HOST) && fromAddress !== env.SMTP_USER.trim().toLowerCase())
    ctx.addIssue({ code: "custom", path: ["MAIL_FROM"], message: "must use the SMTP_USER address with Titan Email" });
});

export type MailConfig = z.infer<typeof envSchema>;

export type ConfigResult = { ok: true; config: MailConfig } | { ok: false; problems: string[] };

/**
 * Reads and validates the SMTP settings. Deliberately not cached: in development `.env`
 * can be edited while the server runs, and validation is cheap.
 */
export function getMailConfig(): ConfigResult {
  const parsed = envSchema.safeParse({
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT || undefined,
    SMTP_SECURE: process.env.SMTP_SECURE || undefined,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    MAIL_FROM: process.env.MAIL_FROM,
    MAIL_TO: process.env.MAIL_TO,
    MAIL_CC: process.env.MAIL_CC,
  });
  return parsed.success
    ? { ok: true, config: parsed.data }
    : {
        ok: false,
        // e.g. "SMTP_PASS is required" — names only, never values.
        problems: parsed.error.issues.map((i) => `${i.path.join(".") || "config"} ${i.message}`),
      };
}

/** Logs enquiries to the server console instead of emailing them (local testing only). */
export const isDryRun = () => process.env.ENQUIRY_DRY_RUN === "true";

const positiveInt = (value: string | undefined, fallback: number) => {
  const n = Number.parseInt(value ?? "", 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

export const rateLimitConfig = () => ({
  max: positiveInt(process.env.ENQUIRY_RATE_LIMIT_MAX, 5),
  windowMs: positiveInt(process.env.ENQUIRY_RATE_LIMIT_WINDOW_MINUTES, 15) * 60_000,
});
