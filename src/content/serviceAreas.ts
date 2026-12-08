import { images, type SiteImage } from "./images";

export type ServiceArea = {
  slug: string;
  name: string;
  isPrimary: boolean;
  intro: string;
  body: string[];
  image: SiteImage;
  seo: { title: string; description: string };
};

// Only Woodbridge is confirmed. Add nearby towns once the client confirms coverage.
export const serviceAreas: ServiceArea[] = [
  {
    slug: "woodbridge",
    name: "Woodbridge",
    isPrimary: true,
    intro:
      "Wonder Cleaning is a Woodbridge cleaning company. We look after homes across the town with regular cleaning, one-off deep cleans and specialist services.",
    body: [
      "Being local means we're close by when you need us, and easy to reach when you have a question.",
      "Every clean starts with a conversation. Tell us what you need and we'll put together a personalised plan and a free quote.",
    ],
    image: images.hallway,
    seo: {
      title: "Cleaning Services in Woodbridge",
      description:
        "Home cleaning in Woodbridge from a local team. Regular and one-off cleaning, deep cleans, carpets, upholstery, windows and gardens. Free quotes from Wonder Cleaning.",
    },
  },
];

export const getServiceArea = (slug: string) => serviceAreas.find((a) => a.slug === slug);
