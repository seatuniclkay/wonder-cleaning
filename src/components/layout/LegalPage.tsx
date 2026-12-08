import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

type Props = {
  title: string;
  path: string;
  updated: string;
  children: ReactNode;
};

export function LegalPage({ title, path, updated, children }: Props) {
  return (
    <>
      <PageHero crumbs={[{ name: title, path }]} title={title} />
      <section className="section-y">
        <div className="container-site">
          <p className="mb-8 text-sm text-muted">Last updated {updated}</p>
          <div className="max-w-3xl space-y-5 text-ink-soft [&_a]:font-semibold [&_a]:text-forest [&_a]:underline [&_a]:underline-offset-2 [&_h2]:text-h3 [&_h2]:pt-6 [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
