import ExperienceSection from "@/Components/Pages/HomePage/ExperienceSection";
import ProductsSection from "@/Components/Pages/HomePage/ProductsSection";
import SecondSection from "@/Components/Pages/HomePage/SecondSection";
import ServicesSection from "@/Components/Pages/HomePage/ServicesSection";
import StatsSection from "@/Components/Pages/HomePage/StatsSection";
import CTABanner from "@/Components/UI/CTABanner";
import PageHero from "@/Components/UI/PageHero";
import { ctaConfigs } from "@/config/ctaConfig";
import { heroConfigs } from "@/config/heroConfig";

export default function Home() {
  return (
    <div>
      {/* <HeroSection /> */}
      <PageHero config={heroConfigs.home} />
      <SecondSection />
      <ServicesSection />
      <StatsSection />
      <ExperienceSection />
      <ProductsSection />
      <CTABanner {...ctaConfigs.home} />
    </div>
  );
}
