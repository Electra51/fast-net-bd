"use client";

import Button from "@/Components/UI/Button";
import type { CTABannerConfig } from "@/config/ctaConfig";
import type { IconName } from "@/config/heroConfig";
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

// ✅ Resolve icon strings to components on CLIENT side
const iconMap: Record<IconName, LucideIcon> = {
  Wifi,
  ShieldCheck,
  Headphones,
  Network,
  Gauge,
  Users,
  Building2,
  MapPin: Home, // fallback
  Phone,
  Camera,
  Lock,
  Switch: Network,
  Antenna,
  Settings,
  Heart,
  Search,
  ArrowRight,
  Home,
  ChevronRight,
  Zap,
};

type CTAVariant = "red" | "dark" | "gradient";
type CTALayout = "left" | "center";

interface CTABannerProps extends CTABannerConfig {
  className?: string;
}

const variantStyles: Record<CTAVariant, string> = {
  red: "from-[#8b0000] via-[#c41820] to-[#ea1d25]",
  dark: "from-[#1a0a0a] via-[#2d0f0f] to-[#4a1515]",
  gradient: "from-[#ea1d25] via-[#ff4757] to-[#ff6b81]",
};

const CTABanner = ({
  icon,
  title,
  description,
  buttonText,
  buttonHref,
  variant = "red",
  layout = "left",
  backgroundImage,
  className = "",
  showGlow = true,
}: CTABannerProps) => {
  const isCenter = layout === "center";
  const IconComponent = icon ? iconMap[icon] || null : null;

  return (
    <section
      className={`pb-8 sm:pb-12 lg:pb-16 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <motion.div
        className="relative max-w-7xl mx-auto overflow-hidden rounded-xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Background */}
        <div className="relative w-full aspect-video sm:aspect-16/4 lg:aspect-21/3">
          {backgroundImage ? (
            <Image
              src={backgroundImage}
              alt="CTA Background"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
              priority
            />
          ) : (
            <div
              className={`absolute inset-0 bg-linear-to-r ${variantStyles[variant]}`}
            />
          )}
        </div>

        {/* Overlay */}
        {backgroundImage && (
          <>
            <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/40 to-transparent sm:from-black/50 sm:via-black/30" />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
          </>
        )}

        {/* Content */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="w-full px-4 sm:px-6 md:px-10 lg:px-16">
            <div
              className={`flex ${
                isCenter
                  ? "flex-row items-center justify-between text-center"
                  : "flex-col lg:flex-row items-center justify-between"
              } gap-4 sm:gap-6 lg:gap-8`}
            >
              {/* Left Content */}
              <div
                className={`flex ${
                  isCenter
                    ? "flex-row items-center justify-between"
                    : "items-start"
                } gap-4 sm:gap-5 lg:gap-6 flex-1 w-full ${
                  isCenter ? "lg:max-w-2xl" : ""
                }`}
              >
                {/* Icon */}
                {IconComponent && (
                  <motion.div
                    className={`shrink-0 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center ${
                      isCenter
                        ? "w-14 h-14 sm:w-16 sm:h-16"
                        : "w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16"
                    }`}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: 0.3, stiffness: 200 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <IconComponent
                      size={isCenter ? 24 : 20}
                      className={`text-white ${
                        isCenter
                          ? "w-6 h-6 sm:w-7 sm:h-7"
                          : "w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7"
                      }`}
                    />
                  </motion.div>
                )}

                {/* Text */}
                <div
                  className={`flex-1 min-w-0 ${isCenter ? "text-center" : ""}`}
                >
                  <motion.h2
                    className={`font-bold text-white leading-tight mb-1.5 sm:mb-2 ${
                      isCenter
                        ? "text-xl sm:text-2xl lg:text-3xl"
                        : "text-base sm:text-lg md:text-xl lg:text-2xl"
                    }`}
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    {title}
                  </motion.h2>

                  {description && (
                    <motion.p
                      className={`text-white/80 font-medium leading-relaxed ${
                        isCenter
                          ? "text-sm sm:text-base max-w-xl mx-auto"
                          : "text-xs sm:text-sm md:text-base"
                      }`}
                      initial={{ opacity: 0, y: -10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                    >
                      {description}
                    </motion.p>
                  )}
                </div>
              </div>

              {/* Button */}
              <motion.div
                className={`shrink-0 ${
                  isCenter ? "w-full sm:w-auto mt-2" : "w-full lg:w-auto"
                }`}
                initial={{ opacity: 0, x: isCenter ? 0 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Button
                  variant="solid"
                  size={isCenter ? "lg" : "md"}
                  href={buttonHref}
                  className="w-full sm:w-auto bg-white text-primary hover:bg-gray-100 shadow-xl shadow-black/20 border-0 whitespace-nowrap"
                >
                  {buttonText}
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Glow */}
        {showGlow && (
          <motion.div
            className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1 }}
          />
        )}
      </motion.div>
    </section>
  );
};

export default CTABanner;
