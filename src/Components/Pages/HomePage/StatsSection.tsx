"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import { Award, Globe, Headphones, Shield } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "99%",
    label: "Network Uptime",
  },
  {
    icon: Globe,
    value: "Global Reach",
    label: "Nationwide Coverage",
  },
  {
    icon: Shield,
    value: "Enterprise Security",
    label: "Advanced Protection",
  },
  {
    icon: Headphones,
    value: "24/7",
    label: "Expert Support",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const StatsSection = () => {
  return (
    <section className="relative py-16 lg:py-20 overflow-hidden">
      {/* Dark Background with Red Wave */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />

      {/* Red Wave Pattern */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-40 opacity-30"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.3 }}
        viewport={{ once: true }}
      >
        <svg
          viewBox="0 0 1440 160"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,80 C240,160 480,0 720,80 C960,160 1200,0 1440,80 L1440,160 L0,160 Z"
            fill="#ea1d25"
            opacity="0.4"
          />
          <path
            d="M0,100 C240,40 480,160 720,100 C960,40 1200,160 1440,100 L1440,160 L0,160 Z"
            fill="#ea1d25"
            opacity="0.2"
          />
        </svg>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
              The Backbone of
              <br />
              <span className="text-white">Global Commerce</span>
            </h2>
            <p className="text-gray-400 text-sm lg:text-base mb-8 leading-relaxed">
              Trusted by thousands of businesses every single day to keep the
              world connected.
            </p>
            <Button variant="dark" size="md" href="/about">
              See Our Impact
            </Button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center relative"
                // variants={itemVariants}
              >
                {/* Vertical Divider (except first) */}
                {index > 0 && (
                  <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-white/10" />
                )}

                {/* Icon */}
                <motion.div
                  className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <stat.icon size={24} className="text-primary" />
                </motion.div>

                {/* Value */}
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </h3>

                {/* Label */}
                <p className="text-xs lg:text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
