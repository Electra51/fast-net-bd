"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Swal from "sweetalert2";

const CoverageChecker = () => {
  const [location, setLocation] = useState("");

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();

    if (!location.trim()) {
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
      text: `Fastnet is available in "${location}". Contact us to get connected.`,
      background: "#1a1a2e",
      color: "#fff",
      customClass: { popup: "rounded-xl" },
    });
    setLocation("");
  };

  return (
    <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 mx-4">
      <motion.div
        className="relative max-w-7xl mx-auto bg-white rounded-2xl border border-gray-100 overflow-hidden py-5 px-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/coverage/banner.png"
            alt="Background Pattern"
            fill
            className="object-contain object-right"
          />
        </div>

        <div className="relative z-10 p-6 sm:p-8 lg:p-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              {/* Title */}
              <motion.h2
                className="text-2xl sm:text-2xl lg:text-2xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Check Coverage in Uttara
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                className="text-sm sm:text-base text-gray-600 mb-6 lg:mb-8"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Enter your location to see if Fastnet is available near you.
              </motion.p>

              {/* Search Form */}
              <motion.form
                onSubmit={handleCheck}
                className="flex flex-col sm:flex-row gap-3"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="relative flex-1">
                  <MapPin
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter your area, sector or road"
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <motion.button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/30 whitespace-nowrap"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Check Now
                  <ArrowRight size={18} />
                </motion.button>
              </motion.form>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CoverageChecker;
