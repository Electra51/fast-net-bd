import ProductsCTA from "@/Components/Pages/ProductPage/ProductsCTA";
import ProductsGrid from "@/Components/Pages/ProductPage/ProductsGrid";
import PageHero from "@/Components/UI/PageHero";
import { heroConfigs } from "@/config/heroConfig";

const page = () => {
  return (
    <div>
      <PageHero config={heroConfigs.products} />
      {/* <ProductsHero /> */}
      <ProductsGrid />
      <ProductsCTA />
    </div>
  );
};

export default page;
