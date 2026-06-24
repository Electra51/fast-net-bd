"use client";

import { motion } from "framer-motion";
import { Headphones, Pencil, Search, Send } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description: "We analyze your needs and understand your business goals.",
  },
  {
    number: "02",
    icon: Pencil,
    title: "Design",
    description: "We design a tailored solution that fits your requirements.",
  },
  {
    number: "03",
    icon: Send,
    title: "Deliver",
    description: "Our team implements the solution with precision.",
  },
  {
    number: "04",
    icon: Headphones,
    title: "Support",
    description: "We provide ongoing support to ensure seamless performance.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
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

const ProcessSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-bold text-xs tracking-[0.2em] uppercase mb-3">
            Our Process
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            Simple Steps.
            <br />
            Powerful <span className="text-primary">Results.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px]">
            <svg
              className="w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 100 2"
            >
              <line
                x1="0"
                y1="1"
                x2="100"
                y2="1"
                stroke="#ea1d25"
                strokeWidth="0.5"
                strokeDasharray="2,2"
                opacity="0.4"
              />
            </svg>
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className="relative text-center lg:text-left"
              variants={itemVariants}
            >
              {/* Icon Circle */}
              <div className="relative inline-flex mb-5">
                <motion.div
                  className="w-20 h-20 rounded-full bg-white border-2 border-primary/20 flex items-center justify-center shadow-sm"
                  whileHover={{ scale: 1.1, borderColor: "#ea1d25" }}
                >
                  <step.icon size={28} className="text-primary" />
                </motion.div>

                {/* Number Badge */}
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-md">
                  <span className="text-[10px] font-bold text-white">
                    {step.number}
                  </span>
                </div>

                {/* Arrow (except last) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-6 -translate-y-1/2 w-8 items-center justify-center">
                    <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
                      <path
                        d="M0 6 H20 M20 6 L15 1 M20 6 L15 11"
                        stroke="#ea1d25"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.4"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-[220px] mx-auto lg:mx-0">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;
