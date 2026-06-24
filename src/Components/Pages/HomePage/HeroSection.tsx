"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import { Building2, Headphones, Shield, Wifi, Zap } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Wifi,
    title: "100% Fiber",
    description: "Pure Fiber Network",
  },
  {
    icon: Zap,
    title: "99% Uptime",
    description: "Reliable Connection",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Always Here For You",
  },
  {
    icon: Shield,
    title: "Secure Network",
    description: "Enterprise Grade Security",
  },
];

const HeroSection = () => {
  return (
    <section className="relative h-min-screen flex items-center pt-20 overflow-hidden ">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Tagline */}
            <motion.p
              className="text-primary font-bold text-sm lg:text-base mb-2 md:mb-4 tracking-tighter uppercase"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Fast. Reliable. Future-Ready
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-5xl font-bold text-gray-900 leading-11 lg:leading-15 tracking-tighter mb-2 md:mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Ultrafast Connectivity{" "}
              <span className="block">
                Built for{" "}
                <span className="text-primary relative inline-block">
                  Business
                </span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-black text-base lg:text-lg mb-4.5 max-w-xs md:max-w-sm tracking-15"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              High-performance fiber internet and smart network solutions to
              keep your business always ahead.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex sm:flex-row gap-4 mb-4 md:mb-12"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                href="/contact"
                size="md"
                className="text-sm md:text-base px-3 font-medium md:font-semibold"
              >
                Get Connected
              </Button>
              <Button
                href="/services"
                variant="outline"
                size="md"
                className="border-gray-300 hover:border-primary text-black text-sm md:text-base px-3 font-medium md:font-semibold"
              >
                Explore Solutions
              </Button>
            </motion.div>

            {/* Features */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-x-3 lg:gap-x-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="grid grid-cols-[20%_80%] items-center gap-1.5 text-center p-2 rounded-xl hover:bg-white/50 transition-colors duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <feature.icon size={24} className="text-primary" />

                  <div>
                    <h3 className="text-sm lg:text-sm font-bold text-gray-900 mb-1 text-start text-nowrap">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-secondary text-start text-nowrap -mt-1">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            {/* Main Hero Image */}
            <motion.div
              className="relative z-10"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <Image
                src="/images/home/hero1.png"
                alt="Fastnet BD Router - Ultrafast Connectivity"
                width={800}
                height={700}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>

            {/* Floating Card */}
            <motion.div
              className="absolute top-[55%] right-9 rotate-1 -translate-y-1/2 bg-[#fcf8f9]/85 backdrop-blur-sm rounded-2xl shadow-2xl p-6 lg:p-6 max-w-45 z-20 border-2 border-white"
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <motion.div
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.3, type: "spring" }}
              >
                <Building2 size={20} className="text-primary" />
              </motion.div>
              <h3 className="text-lg lg:text-base font-bold text-black mb-2 leading-6.5 tracking-tighter">
                Connecting Businesses, Empowering Bangladesh.
              </h3>
              <motion.div
                className="w-12 h-1 bg-primary rounded-full mt-4"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                style={{ originX: 0 }}
              />
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-8 bg-primary/5 rounded-full blur-xl"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
