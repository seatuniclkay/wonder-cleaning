import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { WhyChoose } from "@/components/sections/WhyChoose";

export const metadata = pageMetadata({
  title: "Why Choose Us",
  description:
    "Why Woodbridge homes choose Wonder Cleaning: dependable cleaning, attention to detail and flexible one-off or regular cleans. Get a free quote today.",
  path: "/why-choose-us",
});

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Why Choose Us", path: "/why-choose-us" }]}
        title={
          <>
            Why Choose <span className="text-forest">Us</span>
          </>
        }
      />
      <WhyChoose
        title={
          <>
            Cleaning You Can <span className="text-forest">Rely On</span>
          </>
        }
      />
      <FinalCTA />
    </>
  );
}
