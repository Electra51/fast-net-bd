"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";

import type { Product } from "@/products";
import Button from "./Button";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  return (
    <motion.div
      className="bg-white border border-gray-100 rounded-2xl p-6 lg:p-8 hover:shadow-xl hover:border-primary/20 transition-all duration-500 group flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
    >
      {/* Product Image */}
      <div className="relative h-44 lg:h-52 mb-6 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          width={280}
          height={200}
          className="object-contain max-h-full max-w-full group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">
        {product.title}
      </h3>

      {/* Features */}
      <ul className="space-y-2.5 mb-6 flex-1">
        {product.features.map((feature:any) => (
          <li
            key={feature}
            className="flex items-center gap-2.5 text-sm text-gray-600"
          >
            <span className="flex-shrink-0 w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center">
              <Check size={10} className="text-primary" strokeWidth={3} />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      {/* View Details Button */}
      <Button
        variant="outline"
        size="md"
        href={`/products/${product.slug}`}
        iconRight={ArrowRight}
        className="w-full justify-between"
      >
        View Details
      </Button>
    </motion.div>
  );
};

export default ProductCard;