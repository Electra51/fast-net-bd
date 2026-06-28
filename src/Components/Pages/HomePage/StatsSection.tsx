"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
  {
    image: "/images/home/99.png",
    value: "99%",
    label: "Network Uptime",
  },
  {
    image: "/images/home/global-reach.png",
    value: "Global Reach",
    label: "Nationwide Coverage",
  },
  {
    image: "/images/home/enterprize.png",
    value: "Enterprise Security",
    label: "Advanced Protection",
  },
  {
    image: "/images/home/247.png",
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
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const StatsSection = () => {
  return (
    <div className="mx-4 md:mx-0">
      <section className="relative max-w-7xl mx-auto rounded-xl py-12 lg:py-14 overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[#0a0a0a] rounded-xl" />

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 lg:h-40 opacity-30"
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

        <div className="relative z-10">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 leading-tight">
                The Backbone of
                <br />
                <span className="text-white">Global Commerce</span>
              </h2>
              <p className="text-gray-400 text-sm lg:text-base max-w-sm lg:max-w-xs mx-auto lg:mx-0 mb-4 leading-6">
                Trusted by thousands of businesses every single day to keep the
                world connected.
              </p>
              <div className="flex justify-center lg:justify-start">
                <Button variant="dark" size="md" href="/about">
                  See Our Impact
                </Button>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className={`text-center relative ${
                    index > 0 ? "border-l border-white/10" : ""
                  }`}
                  variants={itemVariants}
                >
                  <Image
                    src={stat.image}
                    alt={stat.label}
                    width={40}
                    height={40}
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
                  />

                  <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white mb-1 leading-tight mt-2">
                    {stat.value}
                  </h3>

                  <p className="text-[11px] sm:text-xs lg:text-sm text-gray-400 leading-snug text-nowrap">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StatsSection;
