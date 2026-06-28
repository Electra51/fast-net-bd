"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import Image from "next/image";

const CTABanner = () => {
  return (
    <section className="pb-8 sm:pb-16 lg:pb-20 mx-4 lg:mx-0">
      <motion.div
        className="relative max-w-7xl mx-auto overflow-hidden rounded-xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="relative w-full aspect-16/10 sm:aspect-16/8 md:aspect-21/7 lg:aspect-21/3">
          <Image
            src="/images/home/last-cover1.png"
            alt="CTA Background"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
            priority
          />
        </div>

        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/40 to-transparent sm:from-black/50 sm:via-black/30" />
        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

        <div className="absolute inset-0 z-10 flex items-center">
          <div className="w-full px-4 sm:px-6 md:px-10 lg:px-16">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-8">
              <div className="flex items-start gap-4 sm:gap-5 lg:gap-6 flex-1 w-full">
                <motion.div
                  className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: 0.3, stiffness: 200 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Building2
                    size={20}
                    className="text-white w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7"
                  />
                </motion.div>

                <div className="flex-1 min-w-0 pt-1 sm:pt-1.5">
                  <motion.h2
                    className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white leading-tight mb-1.5 sm:mb-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    Ready to Power Your Business
                    <br className="hidden sm:block" />
                    with Ultrafast Connectivity?
                  </motion.h2>
                  <motion.p
                    className="text-xs sm:text-sm md:text-base text-white/80 font-medium leading-relaxed"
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

              <motion.div
                className="shrink-0 w-fit mx-auto lg:w-auto"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Button
                  variant="solid"
                  size="lg"
                  href="/contact"
                  className="w-fit sm:w-auto bg-white text-primary hover:bg-gray-100 shadow-xl shadow-black/20 border-0 whitespace-nowrap"
                >
                  Get Connected Now
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"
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
