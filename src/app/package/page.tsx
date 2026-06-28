import PackageCTA from "@/Components/Pages/Pakages/PackageCTA";
import PackagesSection from "@/Components/Pages/Pakages/PackagesSection";
import PageHero from "@/Components/UI/PageHero";
import { heroConfigs } from "@/config/heroConfig";

export const metadata = {
  title: "Packages - Fastnet BD",
  description: "Choose the Perfect Package for Your Business",
};

export default function PackagesPage() {
  return (
    <main>
      <PageHero config={heroConfigs.packages} />
      <PackagesSection />
      <PackageCTA />
    </main>
  );
}
