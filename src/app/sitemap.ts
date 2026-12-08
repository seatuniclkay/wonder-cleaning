import type { MetadataRoute } from "next";
import { serviceAreas } from "@/content/serviceAreas";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  const lastModified = new Date();

  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/get-a-quote", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/why-choose-us", priority: 0.6 },
    { path: "/our-work", priority: 0.6 },
    { path: "/service-areas", priority: 0.6 },
    ...serviceAreas.map((a) => ({ path: `/service-areas/${a.slug}`, priority: 0.7 })),
    { path: "/faq", priority: 0.5 },
    { path: "/contact", priority: 0.6 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  return pages.map(({ path, priority }) => ({ url: url(path), lastModified, priority }));
}
