import PageHero from "@/Components/UI/PageHero";
import { heroConfigs } from "@/config/heroConfig";

const page = () => {
  return (
    <div>
      <PageHero config={heroConfigs.packages} />
    </div>
  );
};

export default page;
