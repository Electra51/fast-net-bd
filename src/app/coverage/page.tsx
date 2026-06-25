import CoverageGrid from "@/Components/Pages/CoveragePage/CoverageGrid";
import CoverageStats from "@/Components/Pages/CoveragePage/CoverageStats";
import PageHero from "@/Components/UI/PageHero";
import { heroConfigs } from "@/config/heroConfig";

export const metadata = {
  title: "Coverage - Fastnet BD",
  description:
    "Uttara Connected. Always Ahead. Check Fastnet coverage in your area.",
};

export default function CoveragePage() {
  return (
    <main className="bg-white min-h-screen">
      {/* <CoverageHero />
       */}
      <PageHero config={heroConfigs.coverage} />
      <CoverageGrid />
      <CoverageStats />
    </main>
  );
}
