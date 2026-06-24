import ExperienceSection from "@/Components/Pages/HomePage/ExperienceSection";
import HeroSection from "@/Components/Pages/HomePage/HeroSection";
import ProductsSection from "@/Components/Pages/HomePage/ProductsSection";
import ServicesSection from "@/Components/Pages/HomePage/ServicesSection";
import StatsSection from "@/Components/Pages/HomePage/StatsSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <ExperienceSection />
      <ProductsSection />
    </div>
  );
}
