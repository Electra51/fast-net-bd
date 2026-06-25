import ProductsCTA from "@/Components/Pages/ProductPage/ProductsCTA";
import ProductsGrid from "@/Components/Pages/ProductPage/ProductsGrid";
import ProductsHero from "@/Components/Pages/ProductPage/ProductsHero";

const page = () => {
  return (
    <div>
      <ProductsHero />
      <ProductsGrid />
      <ProductsCTA/>
    </div>
  );
};

export default page;
