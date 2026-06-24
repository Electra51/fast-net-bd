"use client";

import { motion, Variants } from "framer-motion";
import { Headphones, Network, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";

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
    <section className="relative h-min-screen flex items-center pt-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        {/* <motion.nav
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
        </motion.nav> */}

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="mb-5">
              <motion.p
                className="text-primary font-bold text-sm lg:text-base mb-2 md:mb-4 tracking-tighter uppercase"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Our Services
              </motion.p>
            </div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-5xl font-bold text-gray-900 leading-11 lg:leading-15 tracking-tighter mb-2 md:mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Smart Solutions.{" "}
              <span className="block">
                Stronger{" "}
                <span className="text-primary relative inline-block">
                  Connections.
                </span>
              </span>
            </motion.h1>

            <motion.p
              className="text-black text-base lg:text-lg mb-4.5 max-w-xs md:max-w-sm tracking-15"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              From high-speed internet to advanced security, we provide
              everything your business needs to stay connected and ahead.
            </motion.p>
          </motion.div>

          {/* Right Content - Router Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            {/* Red Circle Behind Router */}
            {/* <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-[320px] h-[320px] lg:w-[420px] lg:h-[420px] rounded-full bg-primary"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            /> */}

            <motion.div
              className="relative z-10"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Image
                src="/images/home/hero1.png"
                alt="Fastnet BD Router"
                width={600}
                height={450}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Features Row */}
        <motion.div
          className="mt-16 lg:mt-6 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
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
              {index > 0 && (
                <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-px h-16 bg-gray-200" />
              )}

              <motion.div
                className="shrink-0 w-12 h-12 rounded-full bg-[#fdf7f8] flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <feature.icon size={20} className="text-primary" />
              </motion.div>

              <div>
                <h3 className="text-base font-bold text-black mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 w-37">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesHero;
