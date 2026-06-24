"use client";

import { motion, Variants } from "framer-motion";
import {
  ChevronRight,
  Headphones,
  Home,
  Network,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const features = [
  {
    icon: Zap,
    title: "Blazing Fast",
    description: "Uninterrupted speed you can rely on.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Reliable",
    description: "Enterprise-grade security for your peace of mind.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Always here when you need us.",
  },
  {
    icon: Network,
    title: "Scalable Solutions",
    description: "Built to grow with your business.",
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
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const myVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};
const ServicesHero = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-24 lg:pt-28 pb-16 lg:pb-20">
      {/* Faint City Skyline Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute bottom-0 left-0 w-full h-[60%] opacity-[0.04]"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <g>
            <rect x="50" y="200" width="60" height="200" />
            <rect x="130" y="150" width="50" height="250" />
            <rect x="200" y="180" width="70" height="220" />
            <rect x="300" y="100" width="55" height="300" />
            <rect x="380" y="160" width="65" height="240" />
            <rect x="470" y="80" width="50" height="320" />
            <rect x="550" y="140" width="70" height="260" />
            <rect x="650" y="60" width="60" height="340" />
            <rect x="740" y="120" width="55" height="280" />
            <rect x="820" y="90" width="70" height="310" />
            <rect x="920" y="150" width="50" height="250" />
            <rect x="1000" y="70" width="65" height="330" />
            <rect x="1090" y="130" width="60" height="270" />
            <rect x="1180" y="100" width="55" height="300" />
            <rect x="1270" y="160" width="70" height="240" />
            <rect x="1360" y="110" width="60" height="290" />
          </g>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.nav
          className="flex items-center gap-2 mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors"
          >
            <Home size={14} />
            Home
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-sm font-medium text-primary">Services</span>
        </motion.nav>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Label */}
            <div className="mb-5">
              <span className="text-primary font-bold text-xs tracking-[0.2em] uppercase">
                Our Services
              </span>
              <motion.div
                className="mt-2 w-10 h-[2px] bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                style={{ originX: 0 }}
              />
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Smart Solutions.
              <br />
              Stronger{" "}
              <span className="text-primary relative inline-block">
                Connections.
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-2 bg-primary/15 -z-10 rounded"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.7 }}
                  style={{ originX: 0 }}
                />
              </span>
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed max-w-lg mb-8">
              From high-speed internet to advanced security, we provide
              everything your business needs to stay connected and ahead.
            </p>
          </motion.div>

          {/* Right Content - Router Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            {/* Red Circle Behind Router */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-[320px] h-[320px] lg:w-[420px] lg:h-[420px] rounded-full bg-primary"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            />

            {/* Router Image */}
            <motion.div
              className="relative z-10"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Image
                src="/images/hero.png"
                alt="Fastnet BD Router"
                width={600}
                height={450}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>

            {/* Black Platform Base */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-6 lg:h-8 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] rounded-lg shadow-2xl"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              style={{ originX: 0.5 }}
            >
              {/* Red Glow Edge */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-b-lg shadow-[0_0_12px_#ea1d25]" />
              <div className="absolute bottom-0 left-0 right-0 h-3 bg-primary/30 blur-md" />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Features Row */}
        <motion.div
          className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="relative flex items-start gap-4"
              variants={myVariants}
            >
              {/* Vertical Divider (except first) */}
              {index > 0 && (
                <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-px h-16 bg-gray-200" />
              )}

              {/* Icon */}
              <motion.div
                className="flex-shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <feature.icon size={20} className="text-white" />
              </motion.div>

              {/* Text */}
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
};

export default ServicesHero;
