"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import Image from "next/image";

const CTABanner = () => {
  return (
    <section className="pb-20">
      <motion.div
        className="relative max-w-7xl mx-auto overflow-hidden rounded-xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Background Image */}
        <div className="relative w-full aspect-21/7 md:aspect-21/3">
          <Image
            src="/images/home/last-cover1.png"
            alt="CTA Background"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
              {/* Left Content */}
              <div className="flex items-start gap-5 lg:gap-6 flex-1">
                {/* Circular Icon */}
                <motion.div
                  className="shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: 0.3, stiffness: 200 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Building2 size={28} className="text-white lg:w-8 lg:h-8" />
                </motion.div>

                {/* Text */}
                <div>
                  <motion.h2
                    className="text-xl md:text-2xl lg:text-xl font-bold text-white leading-tight mb-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    Ready to Power Your Business
                    <br />
                    with Ultrafast Connectivity?
                  </motion.h2>
                  <motion.p
                    className="text-sm md:text-base text-white/80 font-b"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    Let's build a stronger, smarter, and connected future
                    together.
                  </motion.p>
                </div>
              </div>

              {/* Right Button */}
              <motion.div
                className="shrink-0"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Button
                  variant="solid"
                  size="lg"
                  href="/contact"
                  className="bg-white! text-primary! hover:bg-gray-100! shadow-xl! shadow-black/20! border-0!"
                >
                  Get Connected Now
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Decorative Glow */}
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
        />
      </motion.div>
    </section>
  );
};

export default CTABanner;
