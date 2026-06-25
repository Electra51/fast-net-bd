"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const locations = [
  "Uttara All Sectors",
  "Ranabola",
  "Dour",
  "Kamalpara",
  "Nolvog",
  "Dholipara",
  "Diabari",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const CoverageSection = () => {
  return (
    <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto bg-white border border-gray-100 rounded-2xl shadow-sm p-6 lg:p-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight mb-2">
              Proudly Covering
              <br />
              <span className="text-primary">Uttara and Nearby Areas</span>
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              We are delivering ultra-fast internet in all sectors of Uttara and
              surrounding key areas.
            </p>
          </motion.div>

          {/* Location Chips */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {locations.map((location) => (
              <motion.div
                key={location}
                className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-primary hover:bg-primary/5 transition-all duration-300 group cursor-pointer"
                variants={itemVariants}
                whileHover={{ y: -3, x: 3 }}
              >
                <MapPin
                  size={16}
                  className="text-primary flex-shrink-0 group-hover:scale-110 transition-transform"
                />
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors truncate">
                  {location}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CoverageSection;
