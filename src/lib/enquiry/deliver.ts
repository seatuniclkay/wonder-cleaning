import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { getMailConfig, isDryRun, type MailConfig } from "./config";
import { buildEnquiryEmail, type Enquiry } from "./email";

export type DeliveryStatus = "sent" | "not-configured" | "failed";

// Reuse one mail transport, but rebuild it if the SMTP settings change (e.g. .env edited in dev).
let transporter: { key: string; instance: Transporter } | undefined;

function getTransporter(config: MailConfig) {
  const key = JSON.stringify([config.SMTP_HOST, config.SMTP_PORT, config.SMTP_SECURE, config.SMTP_USER, config.SMTP_PASS]);
  if (transporter?.key === key) return transporter.instance;
  const instance = nodemailer.createTransport({
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    secure: config.SMTP_SECURE, // true for port 465 (implicit TLS); false uses STARTTLS on 587
    auth: { user: config.SMTP_USER, pass: config.SMTP_PASS },
    // Fail fast rather than leaving the visitor waiting on a hung mail server.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  transporter = { key, instance };
  return instance;
}

// Network hiccups worth one retry; auth or address errors will not fix themselves.
const TRANSIENT = new Set(["ETIMEDOUT", "ECONNRESET", "ECONNREFUSED", "ESOCKET", "ECONNECTION", "EDNS"]);

type SmtpError = Error & { code?: string; responseCode?: number; command?: string };

function describe(error: SmtpError) {
  if (error.code === "EAUTH") return "SMTP login failed — check SMTP_USER and SMTP_PASS.";
  if (error.code === "EENVELOPE") return "The mail server rejected the sender or recipient — check MAIL_FROM and MAIL_TO.";
  if (error.code && TRANSIENT.has(error.code))
    return `Could not reach the mail server — check SMTP_HOST, SMTP_PORT and SMTP_SECURE (${error.code}).`;
  if (error.responseCode) return `Mail server responded ${error.responseCode}${error.command ? ` to ${error.command}` : ""}.`;
  return error.message;
}

/** Emails an enquiry to the business inbox. Never throws; callers get a status to show the visitor. */
export async function deliverEnquiry(enquiry: Enquiry): Promise<DeliveryStatus> {
  const email = buildEnquiryEmail(enquiry);

  if (isDryRun()) {
    console.info(`[enquiry:dry-run] ${email.subject}\n${email.text}`);
    return "sent";
  }

  const result = getMailConfig();
  if (!result.ok) {
    console.error(`[enquiry] Email is not configured. Fix these values in .env:\n  - ${result.problems.join("\n  - ")}`);
    return "not-configured";
  }
  const { config } = result;

  const message = {
    from: config.MAIL_FROM,
    to: config.MAIL_TO,
    cc: config.MAIL_CC,
    replyTo: email.replyTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
  };

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await getTransporter(config).sendMail(message);
      return "sent";
    } catch (err) {
      const error = err as SmtpError;
      const retry = attempt === 1 && error.code !== undefined && TRANSIENT.has(error.code);
      console.error(`[enquiry] ${enquiry.type} email failed (attempt ${attempt}): ${describe(error)}`);
      if (!retry) break;
      await new Promise((r) => setTimeout(r, 1_500));
    }
  }
  return "failed";
}
