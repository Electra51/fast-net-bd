import ProcessSection from "@/Components/Pages/ServicePage/ProcessSection";
import ServicesList from "@/Components/Pages/ServicePage/ServicesList";
import PageHero from "@/Components/UI/PageHero";
import { heroConfigs } from "@/config/heroConfig";

export const metadata = {
  title: "Services - Fastnet BD",
  description: "Smart Solutions. Stronger Connections.",
};
const page = () => {
  return (
    <div>
      <PageHero config={heroConfigs.services} />
      {/* <ServicesHero /> */}
      <ServicesList />
      <ProcessSection />
    </div>
  );
};

export default page;
