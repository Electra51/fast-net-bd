"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: 15+ Years */}
          <motion.div
            className="relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2">
              {/* Content */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <motion.h2
                  className="text-4xl lg:text-5xl font-extrabold text-primary mb-2"
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: 0.3 }}
                >
                  15+
                </motion.h2>
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                  Years of Experience
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Over a decade of delivering reliable connectivity and smart
                  solutions with unwavering commitment.
                </p>
                <Button variant="outline" size="sm" href="/about">
                  Our Journey
                </Button>
              </div>

              {/* Image */}
              <div className="relative h-64 lg:h-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
                {/* Building Illustration Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-32 h-48 bg-gradient-to-t from-gray-300 to-gray-100 rounded-t-lg" />
                    <div className="absolute top-4 left-4 w-6 h-6 bg-gray-400/30 rounded" />
                    <div className="absolute top-4 right-4 w-6 h-6 bg-gray-400/30 rounded" />
                    <div className="absolute top-16 left-4 w-6 h-6 bg-gray-400/30 rounded" />
                    <div className="absolute top-16 right-4 w-6 h-6 bg-gray-400/30 rounded" />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-12 bg-primary/80 rounded-t" />
                  </div>
                </div>
                {/* Floating Award Badge */}
                <motion.div
                  className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: 0.5 }}
                >
                  <Award size={28} className="text-white" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Future-Ready */}
          <motion.div
            className="relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2">
              {/* Content */}
              <div className="p-8 lg:p-10 flex flex-col justify-center order-2 md:order-1">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                  Future-Ready Infrastructure
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Built with next-gen fiber technology to support your business
                  growth without limits.
                </p>
                <Button variant="outline" size="sm" href="/services">
                  Learn More
                </Button>
              </div>

              {/* Image */}
              <div className="relative h-64 lg:h-auto order-1 md:order-2">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
                {/* Highway/City Illustration */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <div className="relative w-full h-full">
                    {/* City Skyline */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center gap-1 px-4">
                      {[40, 60, 80, 50, 70, 90, 45, 65, 55, 75].map((h, i) => (
                        <div
                          key={i}
                          className="bg-gray-700/50 rounded-t"
                          style={{ width: "8%", height: `${h}%` }}
                        />
                      ))}
                    </div>
                    {/* Light Trails */}
                    <div className="absolute bottom-8 left-0 right-0 h-4 bg-gradient-to-r from-transparent via-primary/60 to-transparent blur-sm" />
                    <div className="absolute bottom-12 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-sm" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
