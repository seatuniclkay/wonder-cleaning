import { serviceHref, services } from "@/content/services";
import { ButtonLink } from "@/components/ui/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-[calc(var(--header-h)+3.5rem)] pb-section">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="max-lg:text-center lg:col-span-7">
          <h1 className="text-h1 text-forest-950">
            Page <span className="text-forest">Not Found</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-xl text-muted max-lg:mx-auto">
            The page you&apos;re looking for has moved or no longer exists. Try one of these instead.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 max-lg:justify-center">
            <ButtonLink href="/" arrow>
              Back to Home
            </ButtonLink>
            <ButtonLink href="/get-a-quote" variant="secondary">
              Get a Free Quote
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Services" className="lg:col-span-4 lg:col-start-9">
          <p className="text-label text-muted">Our services</p>
          <ul className="mt-4 border-t border-line">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link href={serviceHref(s.slug)} className="flex min-h-14 items-center font-display text-xl text-ink hover:text-forest">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
