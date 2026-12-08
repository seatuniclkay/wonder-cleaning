"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { site } from "@/content/site";
import { Button, ButtonLink } from "@/components/ui/Button";

/** Friendly fallback when a page crashes, so visitors still have a way to reach the business. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="pt-[calc(var(--header-h)+3.5rem)] pb-section">
      <div className="container-site max-lg:text-center">
        <h1 className="text-h1 text-forest-950">
          Something <span className="text-forest">Went Wrong</span>
        </h1>
        <p className="text-body-lg mt-6 max-w-xl text-muted max-lg:mx-auto">
          Sorry, this page couldn&apos;t load. Please try again, or call us on{" "}
          <a href={site.contact.phone.href} className="font-semibold text-forest underline underline-offset-2">
            {site.contact.phone.display}
          </a>
          .
        </p>
        <div className="mt-9 flex flex-wrap gap-3 max-lg:justify-center">
          <Button onClick={() => retry()} arrow>
            Try Again
          </Button>
          <ButtonLink href="/" variant="secondary">
            Back to Home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
