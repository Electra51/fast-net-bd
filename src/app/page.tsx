import SecondSection from "@/Components/Pages/HomePage/SecondSection";
import ServicesSection from "@/Components/Pages/HomePage/ServicesSection";
import PageHero from "@/Components/UI/PageHero";
import { heroConfigs } from "@/config/heroConfig";

export default function Home() {
  return (
    <div>
      {/* <HeroSection /> */}
      <PageHero config={heroConfigs.home} />
      <SecondSection />
      <ServicesSection />
      {/* <StatsSection />
      <ExperienceSection />
      <ProductsSection />
      <CTABanner /> */}
    </div>
  );
}
