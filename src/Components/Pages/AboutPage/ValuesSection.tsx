"use client";

import { motion } from "framer-motion";
import { Heart, Settings, ShieldCheck, Users } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    description: "We ensure consistent performance and dependable service.",
  },
  {
    icon: Settings,
    title: "Innovation",
    description: "We embrace new technologies to deliver smarter solutions.",
  },
  {
    icon: Users,
    title: "Customer First",
    description:
      "Our customers' satisfaction is at the heart of everything we do.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We operate with honesty, transparency, and respect.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const ValuesSection = () => {
  return (
    <section className="pb-12 lg:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-bold text-xs lg:text-[13px] xl:text-sm mb-3 md:mb-4 lg:mb-3 xl:mb-4 tracking-tighter uppercase">
            Our Values
          </p>
          <h2 className="text-2xl lg:text-2xl font-bold text-black">
            The Principles That Guide Us
          </h2>
          <motion.div
            className="w-10 h-0.75 bg-primary rounded-full mx-auto mt-3"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
        </motion.div>

        {/* Values Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((value) => (
            <motion.div
              key={value.title}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <motion.div
                className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <value.icon
                  size={22}
                  className="text-primary group-hover:text-white transition-colors duration-300"
                />
              </motion.div>

              {/* Title */}
              <h3 className="text-lg font-bold text-bold mb-2 group-hover:text-primary transition-colors duration-300">
                {value.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ValuesSection;
