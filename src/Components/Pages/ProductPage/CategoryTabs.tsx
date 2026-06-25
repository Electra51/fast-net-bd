"use client";

import { motion } from "framer-motion";
import {
  LayoutGrid,
  Camera,
  ToggleRight,
  Lock,
  Phone,
  Network,
} from "lucide-react";
import type { Category, ProductCategory } from "@/products";

const iconMap = {
  LayoutGrid,
  Camera,
  ToggleRight,
  Lock,
  Phone,
  Network,
} as const;

interface CategoryTabsProps {
  categories: Category[];
  activeCategory: ProductCategory | "all";
  onCategoryChange: (id: ProductCategory | "all") => void;
}

const CategoryTabs = ({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryTabsProps) => {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex items-center gap-2 min-w-max px-1 pb-2">
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon as keyof typeof iconMap];
          const isActive = activeCategory === cat.id;

          return (
            <motion.button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/25"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-primary hover:text-primary"
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Icon size={16} />
              {cat.name}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;