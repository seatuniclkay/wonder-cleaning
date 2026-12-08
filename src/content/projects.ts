import type { ContentStatus } from "@/lib/drafts";
import { workPhoto, type SiteImage } from "./images";

export type Project = {
  id: string;
  title: string;
  /** Room or surface. Service names are left out until the client confirms which service each job was. */
  area: string;
  before: SiteImage;
  after: SiteImage;
  status: ContentStatus;
};

const pair = (id: string, title: string, area: string, before: string, after: string): Project => ({
  id,
  title,
  area,
  before: workPhoto(id, "before", before),
  after: workPhoto(id, "after", after),
  status: "verified",
});

export const projects: Project[] = [
  pair(
    "bathroom",
    "Bathroom Deep Cleaning",
    "Bathroom",
    "Bathroom before cleaning: marked bath panel, grimy floor and debris",
    "The same bathroom after cleaning: bright bath, clean tiles and floor",
  ),
  pair(
    "kitchen-sink",
    "Kitchen Sink Cleaning",
    "Kitchen",
    "Stainless steel sink covered in dark residue before cleaning",
    "The same sink after cleaning, polished and residue-free",
  ),
  pair(
    "bathroom-basin",
    "Bathroom Sink Cleaning",
    "Bathroom",
    "Basin with grime around the taps and a dustpan left in the bowl",
    "The basin after cleaning, bright white with clean taps",
  ),
  pair(
    "herringbone-floor",
    "Herringbone floor",
    "Floors",
    "Herringbone floor covered in dirt and debris",
    "The herringbone floor after cleaning",
  ),
  pair(
    "laminate-floor",
    "Laminate floor",
    "Floors",
    "Laminate floor with spilled debris, stains and a loose hose",
    "The laminate floor after cleaning, clear and even",
  ),
  pair(
    "vinyl-floor-washer",
    "Kitchen floor",
    "Kitchen",
    "Grey vinyl kitchen floor with dark grime beside the washing machine",
    "The kitchen floor after cleaning, even and bright",
  ),
  pair(
    "vinyl-floor-radiator",
    "Floor by the radiator",
    "Kitchen",
    "Dirty vinyl floor under a radiator, mid-clean",
    "The vinyl floor after cleaning, with an even sheen",
  ),
  pair(
    "vinyl-floor-doorway",
    "Doorway floor",
    "Floors",
    "Dirt and debris gathered in a doorway corner",
    "The floor near the doorway after cleaning",
  ),
];
