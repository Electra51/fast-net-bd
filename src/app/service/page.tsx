import ProcessSection from "@/Components/Pages/ServicePage/ProcessSection";
import ServicesHero from "@/Components/Pages/ServicePage/ServicesHero";
import ServicesList from "@/Components/Pages/ServicePage/ServicesList";

export const metadata = {
  title: "Services - Fastnet BD",
  description: "Smart Solutions. Stronger Connections.",
};
const page = () => {
  return (
    <div>
      <ServicesHero />
      <ServicesList />
      <ProcessSection />
    </div>
  );
};

export default page;
