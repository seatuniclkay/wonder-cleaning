import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata = pageMetadata({
  title: "Terms",
  description: "Terms of use for the Wonder Cleaning website.",
  path: "/terms",
});

// TODO(client): these are website terms of use only. Service terms (payment, cancellation,
// access, liability) must come from the client and be reviewed before publishing.
export default function TermsPage() {
  return (
    <LegalPage title="Terms" path="/terms" updated="September 2026">
      <p>
        These terms apply to your use of the {site.name} website. By using the site you agree to them.
      </p>

      <h2>Information on this website</h2>
      <p>
        We aim to keep the information on this website accurate and up to date, but it is provided for general
        information only. Services, availability and coverage are confirmed when we respond to your enquiry.
      </p>

      <h2>Quotes</h2>
      <p>
        Submitting a quote request doesn&apos;t create a booking or a contract. Any quote we send will set out what&apos;s
        included, and the terms that apply to your cleaning will be agreed with you before work begins.
      </p>

      <h2>Photographs</h2>
      <p>
        Project photos on the &quot;Our Work&quot; page are from our own jobs. Other photographs on this website are
        illustrative.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
