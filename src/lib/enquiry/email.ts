import "server-only";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { NOT_SURE, type ContactInput, type QuickEnquiryInput, type QuoteInput } from "./schemas";

export type QuoteData = Omit<QuoteInput, "website" | "consent">;
export type ContactData = Omit<ContactInput, "website" | "consent">;
export type QuickData = Omit<QuickEnquiryInput, "website" | "consent" | "fillMs">;

export type Enquiry =
  | { type: "quote"; data: QuoteData; submittedAt: Date }
  | { type: "contact"; data: ContactData; submittedAt: Date }
  | { type: "quick"; data: QuickData; submittedAt: Date };

type Row = { label: string; value: string; href?: string; multiline?: boolean };

export type EmailContent = { subject: string; text: string; html: string; replyTo: { name: string; address: string } };

const serviceName = (slug: string) => services.find((s) => s.slug === slug)?.name ?? slug;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Subjects must stay on one line (no header injection via user input). */
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

const ukTime = (date: Date) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Europe/London" }).format(date);

function quoteRows(d: QuoteData): Row[] {
  const office = d.propertyType === "Office";
  return [
    { label: "Services", value: [...d.services.map(serviceName), d.otherService].filter(Boolean).join(", ") },
    { label: "Property type", value: d.propertyType },
    { label: office ? "Rooms" : "Bedrooms", value: d.bedrooms },
    { label: office ? "Toilets / washrooms" : "Bathrooms", value: d.bathrooms },
    { label: "Postcode", value: d.postcode.toUpperCase() },
    { label: "Frequency", value: d.frequency },
    { label: "Notes", value: d.notes || "—", multiline: true },
    { label: "Name", value: d.name },
    { label: "Email", value: d.email, href: `mailto:${d.email}` },
    { label: "Phone", value: d.phone, href: `tel:${d.phone.replace(/\s+/g, "")}` },
    { label: "Prefers contact by", value: d.contactMethod },
  ];
}

function contactRows(d: ContactData): Row[] {
  return [
    { label: "Enquiry type", value: d.enquiryType },
    ...(d.service ? [{ label: "Service", value: serviceName(d.service) }] : []),
    { label: "Name", value: d.name },
    { label: "Email", value: d.email, href: `mailto:${d.email}` },
    { label: "Phone", value: d.phone || "—", ...(d.phone ? { href: `tel:${d.phone.replace(/\s+/g, "")}` } : {}) },
    { label: "Message", value: d.message, multiline: true },
  ];
}

function quickRows(d: QuickData): Row[] {
  return [
    { label: "Service", value: d.service === NOT_SURE ? "Not sure yet" : serviceName(d.service) },
    { label: "How often", value: d.frequency },
    { label: "Name", value: d.name },
    { label: "Email", value: d.email, href: `mailto:${d.email}` },
    { label: "Phone", value: d.phone || "—", ...(d.phone ? { href: `tel:${d.phone.replace(/\s+/g, "")}` } : {}) },
    { label: "Message", value: d.message || "—", multiline: true },
  ];
}

function renderHtml(title: string, intro: string, rows: Row[]) {
  const body = rows
    .map((r) => {
      const value = escapeHtml(r.value);
      const cell = r.href
        ? `<a href="${escapeHtml(r.href)}" style="color:#167c79;">${value}</a>`
        : r.multiline
          ? value.replace(/\n/g, "<br>")
          : value;
      return `<tr>
        <td style="padding:10px 16px 10px 0;vertical-align:top;color:#526571;font-size:13px;white-space:nowrap;border-bottom:1px solid #dde5e8;">${escapeHtml(r.label)}</td>
        <td style="padding:10px 0;vertical-align:top;color:#142d3b;font-size:15px;border-bottom:1px solid #dde5e8;">${cell}</td>
      </tr>`;
    })
    .join("");
  return `<!doctype html>
<html lang="en-GB"><body style="margin:0;background:#f2f8f9;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f8f9;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:10px;overflow:hidden;">
        <tr><td style="background:#142d3b;padding:20px 24px;color:#ffffff;font-size:20px;font-weight:bold;">${escapeHtml(title)}</td></tr>
        <tr><td style="padding:20px 24px 4px;color:#354d59;font-size:14px;">${escapeHtml(intro)}</td></tr>
        <tr><td style="padding:8px 24px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}</table>
        </td></tr>
        <tr><td style="padding:14px 24px;background:#f2f8f9;color:#526571;font-size:12px;">Sent from the ${escapeHtml(site.name)} website. Reply to this email to answer the customer directly.</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

function renderText(title: string, intro: string, rows: Row[]) {
  const lines = rows.map((r) => (r.multiline ? `${r.label}:\n${r.value}\n` : `${r.label}: ${r.value}`));
  return [title, "", intro, "", ...lines, "", `Sent from the ${site.name} website. Reply to this email to answer the customer directly.`].join("\n");
}

export function buildEnquiryEmail(enquiry: Enquiry): EmailContent {
  const when = ukTime(enquiry.submittedAt);
  const { data } = enquiry;
  const replyTo = { name: oneLine(data.name), address: data.email };

  if (enquiry.type === "quote") {
    const title = "New quote request";
    const intro = `Submitted ${when} via the Get a Quote form.`;
    const rows = quoteRows(enquiry.data);
    return {
      subject: oneLine(`New quote request — ${enquiry.data.name} (${enquiry.data.postcode.toUpperCase()})`),
      text: renderText(title, intro, rows),
      html: renderHtml(title, intro, rows),
      replyTo,
    };
  }

  if (enquiry.type === "quick") {
    const title = "New quick enquiry";
    const intro = `Submitted ${when} via the enquiry form at the bottom of the website.`;
    const rows = quickRows(enquiry.data);
    const service = enquiry.data.service === NOT_SURE ? "Not sure yet" : serviceName(enquiry.data.service);
    return {
      subject: oneLine(`New quick enquiry — ${enquiry.data.name}: ${service}`),
      text: renderText(title, intro, rows),
      html: renderHtml(title, intro, rows),
      replyTo,
    };
  }

  const title = "New website message";
  const intro = `Submitted ${when} via the Contact form.`;
  const rows = contactRows(enquiry.data);
  return {
    subject: oneLine(`New website message — ${enquiry.data.name}: ${enquiry.data.enquiryType}`),
    text: renderText(title, intro, rows),
    html: renderHtml(title, intro, rows),
    replyTo,
  };
}
