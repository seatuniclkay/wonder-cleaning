import { images, type SiteImage } from "./images";

export type Service = {
  slug: string;
  name: string;
  /** One line for cards and menus. */
  summary: string;
  /** Paragraph on the all-services page. */
  intro: string;
  image: SiteImage;
  /** Short names of what the clean covers, listed under the intro. */
  included: string[];
  /** Used in the service's structured data for search engines. */
  seo: { description: string };
};

export const services: Service[] = [
  {
    slug: "kitchen-cleaning",
    name: "Kitchen Cleaning",
    summary:
      "We clean appliances, disinfect worktops, and wipe down cabinets to keep your kitchen fresh and hygienic.",
    intro:
      "We'll tackle greasy appliances, disinfect countertops, clean cabinets, and leave your kitchen sparkling.",
    image: images.kitchen,
    included: ["Appliances", "Countertops", "Cabinets"],
    seo: {
      description:
        "Kitchen cleaning in Woodbridge from Wonder Cleaning. We tackle greasy appliances, disinfect countertops and clean cabinets. Get a free quote.",
    },
  },
  {
    slug: "bathroom-cleaning",
    name: "Bathroom Cleaning",
    summary:
      "We thoroughly clean showers, toilets, and sinks to leave your bathroom fresh, spotless, and hygienic.",
    intro:
      "We'll scrub showers, toilets, and sinks, ensuring your bathroom is spotless and hygienic.",
    image: images.bathroom,
    included: ["Showers", "Toilets", "Sinks"],
    seo: {
      description:
        "Bathroom cleaning in Woodbridge from Wonder Cleaning. We scrub showers, toilets and sinks so your bathroom is spotless and hygienic. Free quotes.",
    },
  },
  {
    slug: "living-room-cleaning",
    name: "Living Room Cleaning",
    summary:
      "We dust furniture, vacuum carpets and upholstery, and tidy your living space for a clean, comfortable home.",
    intro:
      "We'll dust furniture and electronics, vacuum carpets and upholstery, and tidy the space for a relaxing atmosphere.",
    image: images.livingRoomCleaning,
    included: ["Furniture and electronics", "Carpets and upholstery", "A tidy space"],
    seo: {
      description:
        "Living room cleaning in Woodbridge from Wonder Cleaning. We dust furniture and electronics, vacuum carpets and upholstery, and tidy the space. Free quotes.",
    },
  },
  {
    slug: "hallway-cleaning",
    name: "Hallway Cleaning",
    summary:
      "We sweep and mop floors, remove cobwebs, and keep your hallway clean, fresh, and welcoming.",
    intro:
      "We'll sweep or mop floors, remove cobwebs, and make your entryway shine.",
    image: images.hallwayCleaning,
    included: ["Floors", "Cobwebs", "Entryway"],
    seo: {
      description:
        "Hallway cleaning in Woodbridge from Wonder Cleaning. We sweep or mop floors, remove cobwebs and make your entryway shine. Get a free quote.",
    },
  },
  {
    slug: "bedroom-cleaning",
    name: "Bedroom Cleaning",
    summary:
      "We dust furniture, vacuum floors, and change bed linen upon request to keep your bedroom clean and comfortable.",
    intro:
      "We'll change bed linens (upon request), dust furniture, and vacuum carpets, creating a peaceful and restful haven.",
    image: images.bedroom,
    included: ["Bed linen", "Furniture", "Carpets"],
    seo: {
      description:
        "Bedroom cleaning in Woodbridge from Wonder Cleaning. We change bed linen on request, dust furniture and vacuum carpets. Request a free quote.",
    },
  },
  {
    slug: "upholstery-cleaning",
    name: "Upholstery Cleaning",
    summary:
      "We deep-clean sofas and upholstered furniture to remove dirt, dust, and allergens, leaving them fresh and clean.",
    intro:
      "We use deep-cleaning methods to remove dirt, dust, and allergens from your furniture, leaving it refreshed and revitalized.",
    image: images.upholstery,
    included: ["Deep-cleaning methods", "Dirt, dust and allergens", "Refreshed furniture"],
    seo: {
      description:
        "Upholstery cleaning in Woodbridge. Wonder Cleaning uses deep-cleaning methods to remove dirt, dust and allergens from your furniture. Free quotes.",
    },
  },
  {
    slug: "carpet-cleaning",
    name: "Carpet Cleaning",
    summary:
      "We deep-clean carpets to remove dirt and stains, leaving them fresh, clean, and revitalised.",
    intro:
      "Our powerful cleaning removes dirt, stains, and allergens for fresh-looking and healthier carpets.",
    image: images.carpet,
    included: ["Dirt", "Stains", "Allergens"],
    seo: {
      description:
        "Carpet cleaning in Woodbridge. Wonder Cleaning's powerful cleaning removes dirt, stains and allergens for fresh-looking, healthier carpets. Free quotes.",
    },
  },
  {
    slug: "window-cleaning",
    name: "Window Cleaning",
    summary:
      "We clean interior and exterior windows to remove dirt and smudges, leaving your glass clear and sparkling.",
    intro:
      "We'll make your windows gleam inside and out, allowing for unobstructed views and brighter spaces.",
    image: images.windows,
    included: ["Inside and out", "Brighter rooms"],
    seo: {
      description:
        "Window cleaning in Woodbridge from Wonder Cleaning. Gleaming windows inside and out for brighter rooms and clearer views. Get a free quote.",
    },
  },
  {
    slug: "garden-cleaning",
    name: "Garden Cleaning",
    summary:
      "We remove fallen leaves and garden debris to keep your outdoor spaces clean, tidy, and welcoming.",
    intro:
      "We'll tidy your outdoor space, removing leaves, debris, and keeping your garden areas looking their best.",
    image: images.garden,
    included: ["Leaves and debris", "Tidy outdoor areas"],
    seo: {
      description:
        "Garden cleaning and tidying in Woodbridge. Wonder Cleaning clears leaves and debris to keep your outdoor space looking its best. Free quotes.",
    },
  },
  {
    slug: "domestic-cleaning",
    name: "Domestic Cleaning",
    summary:
      "Regular, room-by-room home cleaning on a schedule that suits you.",
    intro:
      "Regular visits or clean, we clean every room of your home regularly and/or as a one off clean so that you can enjoy spending your time with the things that matter to you.",
    image: images.domestic,
    included: ["Kitchen", "Bathrooms", "Living rooms", "Bedrooms", "Hallways"],
    seo: {
      description:
        "Regular home cleaning in Woodbridge from Wonder Cleaning — kitchens, bathrooms, bedrooms, living rooms and hallways, on a schedule that suits you. Free quotes.",
    },
  },
  {
    slug: "deep-cleaning",
    name: "Deep Cleaning",
    summary:
      "A thorough one-off clean for when your home needs a proper reset.",
    intro:
      "A home can require more than a standard clean up. One-off deep clean is more in depth than surface clean, and will be more in the kitchen, bathroom and living areas to get things back to their fresh and hygienic side.",
    image: images.deepClean,
    included: ["Kitchen deep clean", "Bathroom deep clean", "Living spaces"],
    seo: {
      description:
        "One-off deep cleaning in Woodbridge for kitchens, bathrooms and living spaces. Wonder Cleaning brings your home back to a fresh, hygienic standard. Free quotes.",
    },
  },
];

/** Link to a service: its section on the all-services page. */
export const serviceHref = (slug: string) => `/services#${slug}`;

export const serviceOptions = services.map((s) => ({
  value: s.slug,
  label: s.name,
}));
