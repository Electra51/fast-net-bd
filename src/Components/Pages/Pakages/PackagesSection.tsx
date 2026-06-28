"use client";

import { packages } from "@/packages";
import { motion } from "framer-motion";
import { useState } from "react";
import PackageCard from "./PackageCard";
import PricingToggle from "./PricingToggle";

const PackagesSection = () => {
  const [isHalfYearly, setIsHalfYearly] = useState(false);

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-10 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-3xl font-bold text-black mb-3">
            Our Packages
          </h2>
          <motion.div
            className="w-12 h-1 bg-primary rounded-full mx-auto mb-4"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
          <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto leading-relaxed">
            Flexible plans for businesses of all sizes.
            <br className="hidden sm:block" />
            Upgrade, downgrade or customize anytime.
          </p>
        </motion.div>

        {/* Pricing Toggle */}
        <div className="flex justify-end mb-8 lg:mb-10">
          <PricingToggle
            isHalfYearly={isHalfYearly}
            onToggle={() => setIsHalfYearly(!isHalfYearly)}
          />
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg: any, index: any) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              isHalfYearly={isHalfYearly}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
