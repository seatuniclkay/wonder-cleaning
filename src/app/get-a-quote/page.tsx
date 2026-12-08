import { Mail, Phone } from "lucide-react";
import { processSteps } from "@/content/company";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { QuoteForm } from "@/components/forms/QuoteForm";

export const metadata = pageMetadata({
  title: "Get a Free Quote",
  description:
    "Request a free, no-obligation cleaning quote from Wonder Cleaning in Woodbridge. Tell us what needs cleaning and we'll create a personalised plan.",
  path: "/get-a-quote",
});

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

export default async function GetAQuotePage({
  searchParams,
}: PageProps<"/get-a-quote">) {
  const params = await searchParams;
  const service = first(params.service);
  const postcode = first(params.postcode)?.slice(0, 8);

  return (
    <section className="bg-canvas-deep pb-section">
      <div className="container-site pt-[calc(var(--header-h)+1.5rem)] sm:pt-[calc(var(--header-h)+2rem)]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="max-lg:text-center lg:sticky lg:top-28">
              <h1 className="animate-settle text-h1 text-forest-950">
                Get a <span className="text-forest">Free Quote</span>
              </h1>
              <p className="animate-settle text-body-lg mt-6 text-muted">
                Tell us what needs cleaning, and we&apos;ll prepare a personalised
                quote based on your requirements.
              </p>

              <div className="mt-10 hidden rounded-(--radius-lg) border border-line bg-surface p-6 shadow-[0_20px_40px_-32px_rgba(20,45,59,0.45)] lg:block">
                <h2 className="font-display text-xl font-extrabold text-ink">What Happens Next?</h2>
                <ol className="mt-5">
                  {processSteps.map((s, i) => (
                    <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
                      {/* Line joining this step's number to the next one. */}
                      {i < processSteps.length - 1 && (
                        <span aria-hidden className="absolute top-9 bottom-0 left-[17px] w-0.5 bg-forest/25" />
                      )}
                      <span
                        aria-hidden
                        className="relative grid size-9 shrink-0 place-items-center rounded-full bg-forest font-display text-sm font-bold text-white"
                      >
                        {i + 1}
                      </span>
                      <span className="pt-1">
                        <span className="block font-display font-bold text-ink">{s.title}</span>
                        <span className="mt-1 block text-sm text-muted">{s.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 p-6 text-left rounded-(--radius-lg) border border-line bg-surface shadow-[0_20px_40px_-32px_rgba(20,45,59,0.45)] max-lg:mx-auto max-lg:max-w-md">
                <h2 className="font-display text-xl font-extrabold text-ink">Prefer to Talk?</h2>
                <div className="mt-4 flex flex-col gap-3">
                  <a
                    href={site.contact.phone.href}
                    className="flex items-center gap-3 font-semibold text-ink hover:text-forest"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                      <Phone aria-hidden className="size-[18px]" strokeWidth={1.8} />
                    </span>
                    {site.contact.phone.display}
                  </a>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="flex items-center gap-3 break-all text-ink-soft hover:text-forest"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                      <Mail aria-hidden className="size-[18px]" strokeWidth={1.8} />
                    </span>
                    {site.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-rise rounded-(--radius-lg) border border-line bg-cream p-5 shadow-[0_30px_60px_-45px_rgba(20,33,27,0.45)] sm:p-8 lg:col-span-8 lg:p-12">
            <QuoteForm defaultService={service} defaultPostcode={postcode} />
          </div>
        </div>
      </div>
    </section>
  );
}
