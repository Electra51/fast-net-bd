"use client";

import type { HeroConfig, IconName } from "@/config/heroConfig";
import { motion } from "framer-motion";
import {
  Antenna,
  ArrowRight,
  Building2,
  Camera,
  ChevronRight,
  Gauge,
  Headphones,
  Heart,
  Home,
  Lock,
  MapPin,
  Network,
  Phone,
  Search,
  Settings,
  ShieldCheck,
  Users,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Swal from "sweetalert2";
import Button from "./Button";

// ✅ Icon lookup map (resolved on client side)
const iconMap: Record<IconName, LucideIcon> = {
  Wifi,
  ShieldCheck,
  Headphones,
  Network,
  Gauge,
  Users,
  Building2,
  MapPin,
  Phone,
  Camera,
  Lock,
  Switch: Network, // fallback
  Antenna,
  Settings,
  Heart,
  Search,
  ArrowRight,
  Home,
  ChevronRight,
  Zap,
};

interface PageHeroProps {
  config: HeroConfig;
}

const PageHero = ({ config }: PageHeroProps) => {
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Enter Location",
        text: "Please enter your area, sector or road name.",
        background: "#1a1a2e",
        color: "#fff",
        customClass: { popup: "rounded-xl" },
      });
      return;
    }
    Swal.fire({
      icon: "success",
      title: "Coverage Available!",
      text: `Fastnet is available in "${searchValue}".`,
      background: "#1a1a2e",
      color: "#fff",
      customClass: { popup: "rounded-xl" },
    });
    setSearchValue("");
  };

  return (
    <section
      className={`relative overflow-hidden bg-white pt-20 md:pt-20 lg:pt-24  ${config.page == "products" ? "pb-61 sm:pb-30" : " pb-12 sm:pb-12 lg:pb-16"}`}
    >
      <div className="relative max-w-7xl mx-auto px-6 xs:px-8 md:px-12 lg:px-10 xl:px-4 pt-3 md:pt-6 lg:pt-12 xl:pt-16">
        {/* Breadcrumb */}
        {/* {config.showBreadcrumbs && (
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
            <span className="text-sm font-medium text-primary">
              {config.breadcrumbLabel}
            </span>
          </motion.nav>
        )} */}

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="z-60 relative"
          >
            {/* Label */}
            {/* <div className="mb-5">
              <span className="text-primary font-bold text-xs tracking-[0.2em] uppercase">
                {config.label}
              </span>
              <motion.div
                className="mt-2 w-10 h-0.5 bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                style={{ originX: 0 }}
              />
            </div> */}
            <motion.p
              className="text-primary font-bold text-xs lg:text-[13px] xl:text-sm mb-3 md:mb-4 lg:mb-3 xl:mb-4 tracking-tighter uppercase"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {config.label}
            </motion.p>

            {/* Heading */}
            {/* <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              {config.headingLine1}
              <br />
              {config.headingLine2Start && (
                <span className="text-gray-900">
                  {config.headingLine2Start}
                </span>
              )}
              <span className="text-primary relative inline-block">
                {config.headingLine2Highlight}
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-2 bg-primary/15 -z-10 rounded"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.7 }}
                  style={{ originX: 0 }}
                />
              </span>
            </h1> */}

            {/* Main Heading */}
            <motion.h1
              className="text-3xl xs:text-4xl md:text-5xl lg:text-[39px] xl:text-5xl font-bold text-black leading-8 xs:leading-10 md:leading-11 lg:leading-11 xl:leading-15 tracking-tighter mb-3 md:mb-4 lg:mb-3 xl:mb-4 relative z-50"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {config.headingLine1}
              {/* {config.headingLine2Start && (
                <span className="text-gray-900">
                  {config.headingLine2Start}
                </span>
              )} */}
              <span className="block">
                {config.headingLine2Start}{" "}
                <span className="text-primary relative inline-block">
                  {config.headingLine2Highlight}
                </span>
              </span>
            </motion.h1>

            {/* Description */}
            {/* <p className="text-gray-600 text-base lg:text-lg leading-relaxed max-w-lg mb-8">
              {config.description}
            </p> */}
            <motion.p
              className={`text-black text-sm md:text-base lg:text-base xl:text-lg mb-5 md:mb-6 ${config.page == "packages" ? "lg:mb-17" : "lg:mb-4.5"} max-w-[16rem] xs:max-w-[18rem] md:max-w-xs lg:max-w-xs xl:max-w-sm tracking-15 xs:font-medium`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {config.description}
            </motion.p>

            {config?.buttons && (
              <motion.div
                className="flex sm:flex-row gap-2.5 md:gap-4 mb-4 md:mb-20 lg:mb-12 xl:mb-18"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  href="/contact"
                  className="px-2.5 py-2! xs:px-3 xs:py-2.5! xs:text-sm text-xs md:px-4 md:py-2.5 md:text-sm xl:px-6 xl:py-3 xl:text-base"
                >
                  Get Connected
                </Button>
                <Button
                  href="/services"
                  variant="outline"
                  size="md"
                  className="border-gray-300 hover:border-primary text-black px-2.5 py-2! text-xs md:px-4 md:py-2.5 xs:px-3 xs:py-2.5! xs:text-sm xl:px-6 xl:py-3 xl:text-base font-medium md:font-semibold relative z-50"
                >
                  Explore Solutions
                </Button>
              </motion.div>
            )}
            {config?.buttonsAbout && (
              <motion.div
                className="flex sm:flex-row gap-2.5 md:gap-4 mb-4 md:mb-20 lg:mb-12 xl:mb-18"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  href="/services"
                  variant="outline"
                  size="md"
                  className="border-primary hover:border-primary text-primary px-2.5 py-2! text-xs md:px-4 md:py-2.5 xs:px-3 xs:py-2.5! xs:text-sm xl:px-6 xl:py-3 xl:text-base font-medium md:font-semibold relative z-50"
                >
                  Our Journey
                </Button>
              </motion.div>
            )}

            {/* Features Row */}
            {config.features && (
              <motion.div
                className={` mt-65 xs:mt-70 sm:mt-15 md:mt-0 grid gap-x-3 lg:gap-x-20 xl:gap-x-3 ${
                  config.features.length <= 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : config.features.length <= 3
                      ? "grid-cols-1 sm:grid-cols-3"
                      : "grid-cols-2 md:grid-cols-4"
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                {config.features.map((feature, index) => {
                  const IconComponent = iconMap[feature.icon] || Wifi;
                  return (
                    <motion.div
                      key={feature.title}
                      className="grid lg:grid-cols-[27%_83%] xl:grid-cols-[20%_80%] items-center lg:gap-4 xl:gap-1.5 text-center p-2 rounded-xl hover:bg-white/50 transition-colors duration-300"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      <IconComponent size={24} className="text-primary" />

                      <div>
                        <h3 className="text-sm lg:text-sm font-bold text-gray-900 mb-1 text-start text-nowrap">
                          {feature.title}
                        </h3>
                        <p className="text-xs text-gray-500 text-start text-nowrap -mt-1">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {config.featuresCoverage && (
              <motion.div
                className="w-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                {config.featuresCoverage.map((item, index) => {
                  // const Icon = item.icon;
                  const IconComponent = iconMap[item.icon] || Wifi;
                  return (
                    <motion.div
                      key={item.title}
                      className="flex items-start gap-5 bg-white border-2 border-gray-100 rounded-2xl p-5 lg:p-4 hover:shadow-lg hover:border-gray-200 transition-all duration-300 group mt-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.15, duration: 0.5 }}
                      whileHover={{ x: 4 }}
                    >
                      {/* Icon */}

                      {/* <Icon size={28} className="text-primary" strokeWidth={1.8} /> */}
                      <IconComponent
                        size={28}
                        className="text-primary"
                        strokeWidth={1.8}
                      />

                      {/* Content */}
                      <div className="flex-1 w-45 pt-1">
                        <h3 className="text-base lg:text-lg font-bold text-gray-900 mb-1.5 leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed w-40">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {/* Stats Row */}
            {config.stats && (
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                {config.stats.map((stat, index) => {
                  const IconComponent = iconMap[stat.icon] || Wifi;
                  return (
                    <motion.div
                      key={stat.label}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      <motion.div
                        className="shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                      >
                        <IconComponent size={18} className="text-primary" />
                      </motion.div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900 leading-tight">
                          {stat.value}
                        </h3>
                        <p className="text-xs text-gray-500">{stat.label}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </motion.div>

          <div
            className={`absolute  sm:top-[5%] sm:right-0 lg:top-[-14%] right-3 xs:right-11 ${config?.page == "services" ? "xs:top-[23%]" : config?.page == "products" ? "top-[83%]" : config.page == "coverage" ? "lg:top-[-22%] xl:-right-31 2xl:-right-79 2xl:-top-25" : "top-[35%] xs:top-[38%]"} md:right-0 md:top-0 lg:right-0 xl:-right-7`}
          >
            {/* Right Content - Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            >
              {/* Red Circle */}
              {/* {config.showRedCircle && (
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-[-55%] w-[320px] h-80 lg:w-105 lg:h-105 rounded-full bg-primary"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
              />
            )} */}

              {/* Image */}
              {/* <motion.div
              className="relative z-10"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Image
                src={config.image}
                alt={config.imageAlt}
                width={600}
                height={450}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </motion.div> */}

              {/* Main Hero Image */}
              <motion.div
                className="relative z-10"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <Image
                  src={config.image}
                  alt={config.imageAlt}
                  width={800}
                  height={700}
                  className={`w-full h-auto xs:w-100 md:w-130  ${config.page == "packages" ? "lg:w-210 xl:w-236" : config.page == "products" ? "lg:w-158 xl:w-178" : config.page == "coverage" ? "md:w-260 xl:w-247" : "lg:w-150 xl:w-196"} object-contain`}
                  priority
                />
              </motion.div>
              {/* Floating Card */}

              {config.floatingCard && (
                <motion.div
                  className="absolute top-[48%] xs:top-[50%] md:top-[50%] lg:top-[55%] xl:top-[62%] right-3 sm:top-[54%] sm:right-8 md:right-6 lg:right-16 xl:right-28 rotate-1 -translate-y-1/2 bg-[#fcf8f9]/85 backdrop-blur-sm rounded-md md:rounded-xl xl:rounded-2xl shadow-2xl p-3 md:p-6 lg:p-6 max-w-27 md:max-w-41 lg:max-w-39 xl:max-w-45 z-20 border-2 border-white"
                  initial={{ opacity: 0, x: 50, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  <motion.div
                    className="h-7 w-7 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2 md:mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.3, type: "spring" }}
                  >
                    <Building2
                      size={20}
                      className="text-primary size-[17] md:size-[20]"
                    />
                  </motion.div>
                  <h3 className="text-xs md:text-lg lg:text-base font-semibold md:font-bold text-black mb-2 leading-5 md:leading-6.5 tracking-normal md:tracking-tighter">
                    Connecting Businesses, Empowering Bangladesh.
                  </h3>
                  <motion.div
                    className="w-12 h-1 bg-primary rounded-full mt-2 md:mt-4"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.5, duration: 0.6 }}
                    style={{ originX: 0 }}
                  />
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>

        {config?.featuresBottom && (
          <motion.div
            className="mt-27 xs:mt-60 sm:mt-27 md:mt-27 lg:mt-22 xl:mt-38 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 w-full"
            //   variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {config?.featuresBottom.map((feature, index) => {
              const IconComponent = iconMap[feature.icon] || Wifi;
              return (
                <motion.div
                  key={feature.title}
                  className="relative flex flex-col lg:flex-row items-start gap-3 md:gap-2.5 lg:gap-4 pt-4"
                  //   variants={myVariants}
                >
                  {index > 0 && (
                    <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-px h-16 bg-gray-200" />
                  )}

                  <motion.div
                    className="shrink-0 lg:w-12 lg:h-12 h-10 w-10 md:h-10 md:w-10 rounded-full bg-[#fdf7f8] flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <IconComponent size={24} className="text-primary" />
                  </motion.div>

                  <div>
                    <h3 className="text-base font-bold text-black lg:mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 w-42">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PageHero;
