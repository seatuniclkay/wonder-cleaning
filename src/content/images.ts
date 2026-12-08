export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the file came from, for licensing. */
  source: string;
};

/** Premium stock downloaded under the client's licence and stored in /public. */
const LICENSED = "Licensed premium stock (client licence)";

export const images = {
  aboutHero: {
    src: "/images/about_us_hero.webp",
    alt: "Two cleaners in green aprons and yellow gloves wiping a dining table and mopping the floor",
    width: 1000,
    height: 563,
    source: "Supplied by the client",
  },
  domestic: {
    src: "/images/stock/domestic-kitchen-cleaner.jpg",
    alt: "Cleaner in rubber gloves spraying and wiping a kitchen worktop",
    width: 1500,
    height: 1000,
    source: LICENSED,
  },
  deepClean: {
    src: "/images/stock/deep-clean-gloves.jpg",
    alt: "Gloved hand wiping a wooden surface with a cleaning cloth",
    width: 1500,
    height: 1000,
    source: LICENSED,
  },
  carpet: {
    src: "/images/stock/carpet-vacuum.jpg",
    alt: "Cleaner in an apron vacuuming a living room floor",
    width: 1000,
    height: 1500,
    source: LICENSED,
  },
  upholstery: {
    src: "/images/stock/upholstery-cleaning.jpg",
    alt: "Upholstery cleaning machine lifting dirt from a cream sofa",
    width: 1500,
    height: 1001,
    source: LICENSED,
  },
  windows: {
    src: "/images/stock/window-cleaning.jpg",
    alt: "Cleaner spraying and wiping a large window",
    width: 1000,
    height: 666,
    source: LICENSED,
  },
  garden: {
    src: "/images/stock/garden-patio.jpg",
    alt: "Pressure-washing a garden path beside autumn planting",
    width: 1500,
    height: 1000,
    source: LICENSED,
  },
  kitchen: {
    src: "/images/stock/kitchen-bright.jpg",
    alt: "Modern kitchen with wooden cabinets and a white island worktop",
    width: 1500,
    height: 1500,
    source: LICENSED,
  },
  bathroom: {
    src: "/images/stock/bathroom-modern.jpg",
    alt: "Modern bathroom with a walk-in shower, twin basins and open shelving",
    width: 1500,
    height: 1125,
    source: LICENSED,
  },
  bedroom: {
    src: "/images/stock/bedroom-calm.jpg",
    alt: "Bedroom with an upholstered bed, bedside tables and a soft rug",
    width: 1500,
    height: 844,
    source: LICENSED,
  },
  livingRoom: {
    src: "/images/stock/living-room-bright.jpg",
    alt: "Living room with a grey sofa, patterned rug and chandelier",
    width: 1500,
    height: 844,
    source: LICENSED,
  },
  hallway: {
    src: "/images/stock/hallway-entrance.jpg",
    alt: "Hallway with wooden doors and parquet flooring",
    width: 1500,
    height: 1000,
    source: LICENSED,
  },
  hallwayCleaning: {
    src: "/images/stock/hallway-cleaning.jpg",
    alt: "Mop cleaning a shiny corridor floor",
    width: 1500,
    height: 841,
    source: LICENSED,
  },
  livingRoomCleaning: {
    src: "/images/stock/living-room-cleaning.jpg",
    alt: "Cleaner in yellow gloves tidying a coffee table in a bright living room",
    width: 1500,
    height: 930,
    source: LICENSED,
  },
} satisfies Record<string, SiteImage>;

/** Real Wonder Cleaning job photos, exported as matched 1200×1600 before/after pairs. */
export const workPhoto = (slug: string, stage: "before" | "after", alt: string): SiteImage => ({
  src: `/images/work/${slug}-${stage}.jpg`,
  alt,
  width: 1200,
  height: 1600,
  source: "Wonder Cleaning — original project photo",
});
