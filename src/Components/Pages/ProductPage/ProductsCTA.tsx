"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import { ArrowRight, Headphones } from "lucide-react";


const ProductsCTA = () => {
  return (
    <section className="pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-6 md:p-10 border border-primary/10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left Content */}
          <div className="flex items-center gap-5 flex-1">
            {/* Icon */}
            <motion.div
              className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Headphones size={24} className="text-white md:w-7 md:h-7" />
            </motion.div>

            {/* Text */}
            <div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-1">
                Need Help Choosing the Right Product?
              </h3>
              <p className="text-sm text-gray-600">
                Our experts are here to help you find the perfect solution.
              </p>
            </div>
          </div>

          {/* Button */}
          <Button
            variant="solid"
            size="lg"
            href="/contact"
            iconRight={ArrowRight}
            className="flex-shrink-0"
          >
            Contact Us
          </Button>
        </div>
      </motion.div>
    </section>
  );
};

export default ProductsCTA;