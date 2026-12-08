import type { ReactNode } from "react";

type Crumb = { name: string; path: string };

type Props = {
  /** The page's place in the site; the last entry's path decides the heading style. */
  crumbs: Crumb[];
  title: ReactNode;
  description?: string;
};

/** Keep the page's accessible title without a separate visual hero banner. */
export function PageHero({ title, crumbs, description }: Props) {
  const path = crumbs.at(-1)?.path;
  const contentHasHeading = ["/about", "/why-choose-us", "/contact", "/services", "/service-areas"].includes(path ?? "");

  if (description && !contentHasHeading) {
    return (
      <div className="inner-page-start container-site pt-8 sm:pt-12">
        <h1 className="text-h2 text-ink">{title}</h1>
        <p className="text-body-lg mt-5 max-w-3xl text-muted">{description}</p>
      </div>
    );
  }

  return (
    <h1 className={contentHasHeading
      ? "inner-page-start sr-only"
      : "inner-page-start container-site text-h2 pt-8 text-ink sm:pt-12"}>
      {title}
    </h1>
  );
}
