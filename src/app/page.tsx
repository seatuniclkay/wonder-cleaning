import { pageMetadata } from "@/lib/seo";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { HomeFAQ } from "@/components/sections/HomeFAQ";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { FeatureCards } from "@/components/sections/FeatureCards";
export const metadata = pageMetadata({
  title: "Cleaning Services in Woodbridge | Wonder Cleaning",
  absoluteTitle: true,
  description:
    "Wonder Cleaning provides home and office cleaning in Woodbridge. Explore room cleaning, carpet care, upholstery cleaning, window cleaning, and more. Contact us for a quote.",
  path: "/",
});
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureCards />
      <ServicesShowcase />
      <AboutPreview />
      <BeforeAfterSection />
      <HowItWorks />
      <HomeFAQ />
      <FinalCTA />
    </>
  );
}
