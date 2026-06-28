"use client";

import { Package, PackageTheme, themeColors } from "@/packages";
import { motion } from "framer-motion";
import { ArrowRight, Check, Monitor, Phone, Wifi } from "lucide-react";

interface PackageCardProps {
  pkg: Package;
  isHalfYearly: boolean;
  index: number;
}

const PackageCard = ({ pkg, isHalfYearly, index }: PackageCardProps) => {
  const colors = themeColors[pkg.theme as PackageTheme];
  const price = isHalfYearly ? pkg.halfYearlyPrice : pkg.monthlyPrice;
  const period = isHalfYearly ? "/6 Months" : "/Month";

  return (
    <motion.div
      className="relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 group flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      {/* Background Gradient Shape (Top-Right Diagonal) */}
      <div
        className={`absolute top-0 right-0 w-40 h-40 bg-linear-to-bl ${colors.bgGradient} rounded-bl-full opacity-60 pointer-events-none`}
      />
      <div
        className={`absolute top-0 right-0 w-24 h-24 bg-linear-to-bl ${colors.bgGradient} rounded-bl-full opacity-40 pointer-events-none`}
      />

      {/* Ribbon Badge */}
      <div className="relative flex justify-center pt-4">
        <div
          className={`${colors.ribbon} text-white text-[10px] sm:text-xs font-bold tracking-wider px-4 py-1 rounded-b-lg shadow-md`}
        >
          {pkg.badge}
        </div>
      </div>

      {/* Speed Circle */}
      <div className="relative flex justify-center mt-4 mb-3">
        <motion.div
          className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 ${colors.border} flex flex-col items-center justify-center bg-white`}
          initial={{ scale: 0.8 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", delay: 0.2 + index * 0.1 }}
        >
          <span className="text-[10px] sm:text-xs text-gray-500 font-medium">
            Up To
          </span>
          <span
            className={`text-3xl sm:text-4xl font-extrabold ${colors.text} leading-none`}
          >
            {pkg.speed}
          </span>
          <span className="text-[10px] sm:text-xs text-gray-500 font-medium">
            Mbps
          </span>
        </motion.div>
      </div>

      {/* Icons Row */}
      <div className="flex items-center justify-center gap-4 mb-4">
        {[Wifi, Monitor, Phone].map((Icon, i) => (
          <div
            key={i}
            className={`w-8 h-8 rounded-full ${colors.bg} flex items-center justify-center`}
          >
            <Icon size={14} className={colors.text} />
          </div>
        ))}
      </div>

      {/* Package Name */}
      <h3 className="text-center text-base sm:text-lg font-bold text-gray-900 mb-4">
        {pkg.name}
      </h3>

      {/* Features */}
      <div className="px-5 sm:px-6 flex-1">
        <ul className="space-y-2.5">
          {pkg.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-600"
            >
              <span
                className={`shrink-0 w-4 h-4 rounded-full ${colors.bg} flex items-center justify-center`}
              >
                <Check size={10} className={colors.check} strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div className="px-5 sm:px-6 pt-6 pb-4">
        <div className="text-center mb-4">
          <span className="text-xs sm:text-sm text-gray-500">৳</span>
          <span
            className={`text-2xl sm:text-3xl font-extrabold ${colors.text}`}
          >
            {price.toLocaleString()}
          </span>
          <span className="text-xs sm:text-sm text-gray-500">{period}</span>
        </div>

        {/* CTA Button */}
        <motion.a
          href="/contact"
          className={`w-full flex items-center justify-center gap-2 py-3 ${colors.button} ${colors.buttonHover} text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Get a connection
          <ArrowRight size={16} />
        </motion.a>
      </div>
    </motion.div>
  );
};

export default PackageCard;
