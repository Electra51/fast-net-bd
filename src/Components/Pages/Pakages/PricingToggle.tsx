"use client";

import { motion } from "framer-motion";

interface PricingToggleProps {
  isHalfYearly: boolean;
  onToggle: () => void;
}

const PricingToggle = ({ isHalfYearly, onToggle }: PricingToggleProps) => {
  return (
    <div className="flex items-center justify-center gap-3 relative">
      {/* Save Badge */}
      <motion.div
        className="absolute -top-8 right-0 sm:-top-10 sm:right-4 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="text-[10px] sm:text-xs font-bold text-primary block leading-tight">
          Save up to 10%
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          className="mx-auto text-primary"
        >
          <path
            d="M6 0 L6 10 M3 7 L6 10 L9 7"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </motion.div>

      {/* Monthly */}
      <button
        onClick={() => isHalfYearly && onToggle()}
        className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 ${
          !isHalfYearly
            ? "bg-white text-gray-900 shadow-sm border border-gray-200"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Monthly
      </button>

      {/* Half-yearly */}
      <button
        onClick={() => !isHalfYearly && onToggle()}
        className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 ${
          isHalfYearly
            ? "bg-primary text-white shadow-md shadow-primary/25"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        Half-yearly
      </button>
    </div>
  );
};

export default PricingToggle;
