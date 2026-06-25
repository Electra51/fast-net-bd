"use client";

import { motion } from "framer-motion";
import { Headphones, ShieldCheck, Users, Wifi } from "lucide-react";

const stats = [
  {
    icon: Wifi,
    title: "Blazing Fast",
    description: "Ultra-fast internet for seamless connectivity",
  },
  {
    icon: ShieldCheck,
    title: "99.9%",
    subtitle: "Network Uptime",
    description: "Reliable & consistent performance",
  },
  {
    icon: Headphones,
    title: "24/7",
    subtitle: "Support",
    description: "Always here for you, anytime",
  },
  {
    icon: Users,
    title: "Trusted",
    subtitle: "Across Bangladesh",
    description: "Delivering connectivity you can trust",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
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

const StatsStrip = () => {
  return (
    <section className="py-10 lg:py-14 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto bg-white border border-gray-100 rounded-2xl shadow-sm p-6 lg:p-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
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
                <stat.icon size={22} className="text-primary" />
              </motion.div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-base lg:text-lg font-bold text-gray-900 leading-tight">
                  {stat.title}
                  {stat.subtitle && (
                    <>
                      <br />
                      <span className="text-sm lg:text-base font-semibold text-gray-700">
                        {stat.subtitle}
                      </span>
                    </>
                  )}
                </h3>
                <p className="text-xs lg:text-sm text-gray-500 mt-1 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default StatsStrip;
