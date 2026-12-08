export const about = {
  vision:
    "To become a trusted cleaning service in Woodbridge, recognised for quality, reliability, and customer care.",
  mission:
    "To provide dependable cleaning services that help customers maintain clean, comfortable spaces with less hassle.",
};

export type Milestone = {
  title: string;
  body: string;
  icon: "start" | "team" | "plan";
};

/** Company story told as a roadmap. Every line comes from the business's own copy. */
export const roadmap: Milestone[] = [
  {
    title: "Where We Started",
    body: "Wonder Cleaning began with a simple goal: to make dependable domestic cleaning services more accessible to homes in Woodbridge.",
    icon: "start",
  },
  {
    title: "Who We Are",
    body: "We are a team of cleaning professionals who take pride in providing careful, thorough cleaning and friendly customer service.",
    icon: "team",
  },
  {
    title: "How We Work",
    body: "We discuss your requirements, agree on the cleaning tasks, and arrange a service that suits your property and schedule.",
    icon: "plan",
  },
];

export type ProcessStep = { title: string; body: string };

/** "What happens next" steps on the Get a Quote page. */
export const processSteps: ProcessStep[] = [
  {
    title: "Tell Us What You Need",
    body: "Select your cleaning services and provide a few details.",
  },
  {
    title: "Receive Your Quote",
    body: "We'll review your requirements and provide a free, no-obligation quote.",
  },
  {
    title: "Confirm Your Booking",
    body: "Once you're happy with the quote, we'll arrange a convenient cleaning appointment.",
  },
];
