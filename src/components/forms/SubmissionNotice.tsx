import { AlertCircle } from "lucide-react";
import { site } from "@/content/site";
import type { DeliveryFailure } from "@/lib/enquiry/schemas";

const lead: Record<DeliveryFailure, string> = {
  "not-configured": "Online requests aren't switched on yet. ",
  "delivery-failed": "Sorry — something went wrong sending your request. ",
  "rate-limited": "You've sent a few requests in a short time, so we've paused new ones for now. ",
};

/** Shown when an enquiry couldn't be delivered, so the visitor still has a way to reach us. */
export function SubmissionNotice({ reason }: { reason: DeliveryFailure }) {
  return (
    <div role="alert" className="flex gap-3 rounded-(--radius) border border-red-800/25 bg-red-50 p-4 text-sm text-red-950">
      <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-red-800" />
      <p>
        {lead[reason]}
        Please call us on{" "}
        <a href={site.contact.phone.href} className="font-semibold underline underline-offset-2">
          {site.contact.phone.display}
        </a>{" "}
        or email{" "}
        <a href={`mailto:${site.contact.email}`} className="font-semibold break-all underline underline-offset-2">
          {site.contact.email}
        </a>
        {reason === "delivery-failed" ? ", or try again in a moment." : "."}
      </p>
    </div>
  );
}
