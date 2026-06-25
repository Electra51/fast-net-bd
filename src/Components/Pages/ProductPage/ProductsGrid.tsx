"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import CategoryTabs from "./CategoryTabs";
import { categories, products, type ProductCategory } from "@/products";
import ProductCard from "@/Components/UI/ProductCard";

const ProductsGrid = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">(
    "all"
  );

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p:any) => p.category === activeCategory);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Tabs */}
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Section Header */}
        <motion.div
          className="mt-10 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
            Our Products
          </h2>
          <motion.div
            className="w-10 h-[3px] bg-primary rounded-full mt-2"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ originX: 0 }}
          />
        </motion.div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product:any, index:number) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-gray-500">
                No products found in this category.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProductsGrid;