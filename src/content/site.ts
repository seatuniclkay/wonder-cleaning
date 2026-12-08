export const site = {
  name: "Wonder Cleaning",
  legalName: "Wonder Cleaning Service",
  tagline: "Clean Homes, Happy Life",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wondercleaning.co.uk",
  description:
    "Wonder Cleaning is a domestic cleaning service in Woodbridge. Regular and one-off home cleaning, deep cleans, carpets, upholstery, windows and gardens. Get a free quote.",

  contact: {
    email: "info@wondercleaning.co.uk",
    /**
     * TODO(client): three different numbers appear on the old site
     * (+44 7462 262341 contact block, +44 7448 112594 footer, 07490 413209 social graphic).
     * The contact-block number is used until the client confirms the correct one.
     */
    phone: {
      display: "+44 7462 262341",
      href: "tel:+447462262341",
      international: "+44 7462 262341",
    },
    /** TODO(client): confirm this number is on WhatsApp (uses the main number until confirmed). */
    whatsapp: {
      href: `https://wa.me/447462262341?text=${encodeURIComponent("Hi Wonder Cleaning, I'd like to ask about a clean.")}`,
    },
  },

  location: {
    locality: "Woodbridge",
    // TODO(client): confirm county/region and postcodes covered before adding.
    region: null as string | null,
    country: "GB",
  },

  // TODO(client): opening hours are not published anywhere.
  openingHours: null as string | null,

  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/p/Wonder-Cleaning-Service-61562082483605/",
    },
  ],

  cta: {
    quote: { label: "Get a Free Quote", href: "/get-a-quote" },
    call: { label: "Call Wonder Cleaning" },
  },
} as const;

export type Site = typeof site;
