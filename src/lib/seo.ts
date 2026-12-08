import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Faq } from "@/content/faqs";
import type { Service } from "@/content/services";

const DEFAULT_OG = "/images/og-default.jpg";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Use the title exactly as given, without the " | Wonder Cleaning" suffix. */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, image = DEFAULT_OG, absoluteTitle }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

const abs = (path: string) => new URL(path, site.url).toString();

const businessId = `${site.url}/#business`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: site.legalName,
    alternateName: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    email: site.contact.email,
    telephone: site.contact.phone.international,
    image: abs(DEFAULT_OG),
    logo: abs("/images/logo.png"),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.locality,
      ...(site.location.region ? { addressRegion: site.location.region } : {}),
      addressCountry: site.location.country,
    },
    areaServed: { "@type": "City", name: site.location.locality },
    sameAs: site.social.map((s) => s.href),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.seo.description,
    url: abs(`/services#${service.slug}`),
    image: abs(service.image.src),
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: site.location.locality },
  };
}

/** Only pass verified FAQs — drafts must never reach structured data. */
export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
