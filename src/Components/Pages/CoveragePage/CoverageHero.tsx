"use client";

import { motion } from "framer-motion";
import { ArrowRight, Gauge, MapPin, Network } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Swal from "sweetalert2";

const features = [
  {
    icon: Gauge,
    title: "Built for Uttara",
    description:
      "High-speed internet designed for Uttara's growing homes and businesses.",
  },
  {
    icon: Network,
    title: "Stronger Every Day",
    description:
      "Expanding network. Better connectivity. Right where you need it.",
  },
];

const CoverageHero = () => {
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
    <section className="relative overflow-hidden bg-white pt-24 lg:pt-28">
      {/* City Background Image */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0">
          <Image
            src="/coverage/uttara-city.jpg"
            alt="Uttara City"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
        {/* White Fade Overlay (left side) */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent" />
        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Label */}
            <div className="mb-5">
              <span className="text-primary font-bold text-xs tracking-[0.2em] uppercase">
                Our Coverage
              </span>
              <motion.div
                className="mt-2 w-10 h-[2px] bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                style={{ originX: 0 }}
              />
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Uttara Connected.
              <br />
              <span className="text-primary">Always Ahead.</span>
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed max-w-lg mb-8">
              Fastnet is proud to deliver ultrafast internet across
              Uttara—empowering homes, businesses, and communities to stay
              ahead, every day.
            </p>

            {/* Feature Cards */}
            <div className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-4 bg-white/80 backdrop-blur-sm border border-gray-100 rounded-xl p-4 hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.15 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <feature.icon
                      size={22}
                      className="text-primary group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Empty for city image to show */}
          <div className="hidden lg:block" />
        </div>

        {/* Check Coverage Box */}
        <motion.div
          className="mt-12 lg:mt-16 bg-white border border-gray-100 rounded-2xl shadow-xl p-6 lg:p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left - Form */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                Check Coverage in Uttara
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Enter your location to see if Fastnet is available near you.
              </p>

              <form
                onSubmit={handleCheck}
                className="flex flex-col sm:flex-row gap-3"
              >
                <div className="relative flex-1">
                  <MapPin
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter your area, sector or road"
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
                <motion.button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all duration-300 shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/30 whitespace-nowrap"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Check Now
                  <ArrowRight size={16} />
                </motion.button>
              </form>
            </div>

            {/* Right - Illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <motion.div
                className="relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <svg
                  width="320"
                  height="180"
                  viewBox="0 0 320 180"
                  fill="none"
                  className="w-full max-w-sm"
                >
                  {/* Buildings */}
                  <rect
                    x="20"
                    y="80"
                    width="30"
                    height="80"
                    fill="#fee2e2"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="60"
                    y="50"
                    width="35"
                    height="110"
                    fill="#fee2e2"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="105"
                    y="70"
                    width="25"
                    height="90"
                    fill="#fee2e2"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="140"
                    y="40"
                    width="40"
                    height="120"
                    fill="#fee2e2"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="190"
                    y="60"
                    width="30"
                    height="100"
                    fill="#fee2e2"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="230"
                    y="45"
                    width="35"
                    height="115"
                    fill="#fee2e2"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="275"
                    y="75"
                    width="30"
                    height="85"
                    fill="#fee2e2"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                  />

                  {/* Windows */}
                  {[70, 90, 110, 130].map((y) => (
                    <rect
                      key={y}
                      x="68"
                      y={y}
                      width="6"
                      height="6"
                      fill="#ea1d25"
                      opacity="0.3"
                    />
                  ))}
                  {[50, 70, 90, 110, 130].map((y) => (
                    <rect
                      key={y}
                      x="150"
                      y={y}
                      width="6"
                      height="6"
                      fill="#ea1d25"
                      opacity="0.3"
                    />
                  ))}
                  {[55, 75, 95, 115].map((y) => (
                    <rect
                      key={y}
                      x="240"
                      y={y}
                      width="6"
                      height="6"
                      fill="#ea1d25"
                      opacity="0.3"
                    />
                  ))}

                  {/* Ground Line */}
                  <line
                    x1="0"
                    y1="160"
                    x2="320"
                    y2="160"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                    opacity="0.3"
                  />

                  {/* Location Pin */}
                  <motion.g
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <path
                      d="M160 30 C160 15, 175 10, 175 25 C175 40, 160 55, 160 55 C160 55, 145 40, 145 25 C145 10, 160 15, 160 30 Z"
                      fill="#ea1d25"
                    />
                    <circle cx="160" cy="25" r="5" fill="white" />
                  </motion.g>

                  {/* Signal Rings */}
                  <motion.circle
                    cx="160"
                    cy="150"
                    r="20"
                    fill="none"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                    animate={{ r: [20, 40, 60], opacity: [0.6, 0.3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="160"
                    cy="150"
                    r="20"
                    fill="none"
                    stroke="#ea1d25"
                    strokeWidth="1.5"
                    animate={{ r: [20, 40, 60], opacity: [0.6, 0.3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
                  />
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoverageHero;
