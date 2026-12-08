import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Wonder Cleaning collects, uses and protects the personal information you share with us.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" updated="September 2026">
      <p>
        This policy explains how {site.legalName} (&quot;we&quot;, &quot;us&quot;) handles personal information
        you share with us through this website.
      </p>

      <h2>What we collect</h2>
      <p>When you request a quote or send us a message, we collect the details you enter, which may include:</p>
      <ul>
        <li>your name, email address and phone number</li>
        <li>your postcode and details about your property</li>
        <li>the services you&apos;re interested in and any notes you add</li>
      </ul>

      <h2>How we use it</h2>
      <p>
        We use this information only to respond to your enquiry, prepare a quote and, if you go ahead, arrange and
        deliver your cleaning. We do not sell your information or use it for unrelated marketing.
      </p>

      <h2>Who we share it with</h2>
      <p>
        Enquiries are passed to the service we use to receive and manage them. We don&apos;t share your information
        with anyone else unless the law requires us to.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete the personal information we hold about you by emailing{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>. If you&apos;re unhappy with how we&apos;ve
        handled your information, you can complain to the Information Commissioner&apos;s Office (ICO) at{" "}
        <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
          ico.org.uk
        </a>
        .
      </p>

      <h2>Cookies</h2>
      <p>This website does not use advertising or analytics cookies.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
