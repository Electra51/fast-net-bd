import CoverageChecker from "@/Components/Pages/CoveragePage/CoverageChecker";
import CoverageGrid from "@/Components/Pages/CoveragePage/CoverageGrid";
import CoverageStats from "@/Components/Pages/CoveragePage/CoverageStats";
import CTABanner from "@/Components/UI/CTABanner";
import PageHero from "@/Components/UI/PageHero";
import { ctaConfigs } from "@/config/ctaConfig";
import { heroConfigs } from "@/config/heroConfig";

export const metadata = {
  title: "Coverage - Fastnet BD",
  description:
    "Uttara Connected. Always Ahead. Check Fastnet coverage in your area.",
};

export default function CoveragePage() {
  return (
    <main className="bg-white min-h-screen">
      <PageHero config={heroConfigs.coverage} />
      <div className="-mt-15 lg:-mt-20 relative z-40">
        <CoverageChecker />
      </div>
      <CoverageGrid />
      <CoverageStats />
      <CTABanner {...ctaConfigs.coverage} />
    </main>
  );
}
