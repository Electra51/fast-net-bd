import CoverageSection from "@/Components/Pages/AboutPage/CoverageSection";
import OurStory from "@/Components/Pages/AboutPage/OurStory";
import StatsStrip from "@/Components/Pages/AboutPage/StatsStrip";
import ValuesSection from "@/Components/Pages/AboutPage/ValuesSection";
import PageHero from "@/Components/UI/PageHero";
import { heroConfigs } from "@/config/heroConfig";

export const metadata = {
  title: "About Us - Fastnet BD",
  description:
    "Built on Trust. Driven by Innovation. Learn about Fastnet BD's journey.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero config={heroConfigs.about} />
      <StatsStrip />
      <OurStory />
      <CoverageSection />
      <ValuesSection />
    </main>
  );
}
