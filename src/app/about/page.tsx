import CoverageSection from "@/Components/Pages/AboutPage/CoverageSection";
import OurStory from "@/Components/Pages/AboutPage/OurStory";
import StatsStrip from "@/Components/Pages/AboutPage/StatsStrip";
import ValuesSection from "@/Components/Pages/AboutPage/ValuesSection";

export const metadata = {
  title: "About Us - Fastnet BD",
  description:
    "Built on Trust. Driven by Innovation. Learn about Fastnet BD's journey.",
};

export default function AboutPage() {
  return (
    <main className="bg-gray-50 min-h-screen pt-20 lg:pt-24">
      <StatsStrip />
      <OurStory />
      <CoverageSection />
      <ValuesSection />
    </main>
  );
}
