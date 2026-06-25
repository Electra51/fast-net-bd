import CoverageGrid from "@/Components/Pages/CoveragePage/CoverageGrid";
import CoverageHero from "@/Components/Pages/CoveragePage/CoverageHero";
import CoverageStats from "@/Components/Pages/CoveragePage/CoverageStats";

export const metadata = {
  title: "Coverage - Fastnet BD",
  description:
    "Uttara Connected. Always Ahead. Check Fastnet coverage in your area.",
};

export default function CoveragePage() {
  return (
    <main className="bg-white min-h-screen">
      <CoverageHero />
      <CoverageGrid />
      <CoverageStats />
    </main>
  );
}
