"use client";

import { coverageStats } from "@/coverage";
import { motion } from "framer-motion";
import { Antenna, Building2, Gauge, Headphones, Users } from "lucide-react";

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  Building: Building2,
  Users,
  Antenna,
  Gauge,
  Headphones,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const CoverageStats = () => {
  return (
    <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto bg-white border border-gray-100 rounded-2xl shadow-sm p-6 lg:p-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {coverageStats.map((stat: any, index: any) => {
            const Icon = iconMap[stat.icon] || Building2;
            return (
              <motion.div
                key={stat.title}
                className="flex items-start gap-4"
                variants={itemVariants}
              >
                {/* Vertical Divider (except first) */}
                {index > 0 && (
                  <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gray-100" />
                )}

                {/* Icon */}
                <motion.div
                  className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon size={22} className="text-primary" />
                </motion.div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base lg:text-lg font-bold text-primary leading-tight">
                    {stat.value}
                  </h3>
                  <p className="text-sm font-semibold text-gray-900 mt-0.5">
                    {stat.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CoverageStats;
