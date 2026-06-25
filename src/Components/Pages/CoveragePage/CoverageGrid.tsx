"use client";

import {
  coverageCategories,
  CoverageCategory,
  coverageLocations,
} from "@/coverage";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useState } from "react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

const CoverageGrid = () => {
  const [activeCategory, setActiveCategory] = useState<CoverageCategory>("all");

  const filteredLocations = coverageLocations.filter((loc: any) =>
    loc.category.includes(activeCategory),
  );

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 mb-3">
            Coverage in Uttara
          </h2>
          <motion.div
            className="w-10 h-[3px] bg-primary rounded-full mx-auto mb-4"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
          <p className="text-sm lg:text-base text-gray-500 max-w-xl mx-auto">
            Fastnet is available in all sectors of Uttara and the following key
            areas.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {coverageCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-primary hover:text-primary"
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {cat.name}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Location Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredLocations.map((location: any) => (
              <motion.div
                key={`${location.id}-${activeCategory}`}
                className="bg-white border border-gray-100 rounded-xl px-5 py-4 hover:border-primary hover:shadow-md transition-all duration-300 group cursor-pointer flex items-center gap-3"
                variants={itemVariants}
                whileHover={{ y: -3, x: 3 }}
              >
                <MapPin
                  size={18}
                  className="text-primary flex-shrink-0 group-hover:scale-110 transition-transform"
                />
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors truncate">
                  {location.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CoverageGrid;
