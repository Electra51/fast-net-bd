import CTABanner from "@/Components/Pages/HomePage/CTABanner";
import ExperienceSection from "@/Components/Pages/HomePage/ExperienceSection";
import HeroSection from "@/Components/Pages/HomePage/HeroSection";
import ProductsSection from "@/Components/Pages/HomePage/ProductsSection";
import SecondSection from "@/Components/Pages/HomePage/SecondSection";
import ServicesSection from "@/Components/Pages/HomePage/ServicesSection";
import StatsSection from "@/Components/Pages/HomePage/StatsSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <SecondSection />
      <ServicesSection />
      <StatsSection />
      <ExperienceSection />
      <ProductsSection />
      <CTABanner />
    </div>
  );
}
