import type { ContentStatus } from "@/lib/drafts";

export type Faq = {
  id: string;
  question: string;
  answer: string;
  category: "Booking" | "Pricing" | "On the Day" | "Coverage";
  status: ContentStatus;
};

export const faqs: Faq[] = [
  {
    id: "cost",
    category: "Pricing",
    question: "How much does cleaning cost?",
    answer:
      "Our prices depend on your property, cleaning requirements, and the type of service you need. Contact us for a free, no-obligation quote tailored to your needs.",
    status: "verified",
  },
  {
    id: "regular",
    category: "Booking",
    question: "Can I book regular cleaning?",
    answer:
      "Yes, we offer regular cleaning services as well as one-off cleans. We can arrange a cleaning schedule that suits your needs, availability and budget.",
    status: "verified",
  },
  {
    id: "deep",
    category: "Booking",
    question: "Do you provide one-off deep cleaning?",
    answer:
      "Yes, we offer one-off deep cleaning services for homes that need extra attention. Regular cleaning can also be arranged afterwards if required.",
    status: "verified",
  },
  {
    id: "supplies",
    category: "On the Day",
    question: "Do you provide cleaning supplies?",
    answer:
      "Yes, our cleaners bring the necessary cleaning supplies and equipment. We use eco-friendly cleaning products wherever possible.",
    status: "verified",
  },
  {
    id: "areas",
    category: "Coverage",
    question: "Which areas do you cover?",
    answer:
      "We provide cleaning services in Woodbridge. If you're based nearby and unsure whether we cover your area, please contact us to check availability.",
    status: "verified",
  },
  {
    id: "offices",
    category: "Coverage",
    question: "Do you clean offices as well as homes?",
    answer:
      "Yes, we provide both domestic and office cleaning services in Woodbridge. Contact us with your workplace details, and we'll provide a personalised quote.",
    status: "verified",
  },
];

/** Order the FAQ categories appear in, on the home page tabs and the FAQ page. */
export const faqCategories: Faq["category"][] = ["Pricing", "Booking", "On the Day", "Coverage"];

export const getFaqs = (ids: string[]) =>
  ids.map((id) => faqs.find((f) => f.id === id)).filter((f): f is Faq => Boolean(f));
