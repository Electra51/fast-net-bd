"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import Image from "next/image";

const ExperienceSection = () => {
  return (
    <section className="py-12 lg:py-13 mx-4 md:mx-0">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: 15+ Years */}
          <motion.div
            className="relative grid grid-cols-2 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Content */}
            <div className="p-4 md:p-8 lg:p-10 flex flex-col justify-center">
              <motion.h2
                className="text-4xl lg:text-4xl font-bold text-primary"
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", delay: 0.3 }}
              >
                15+
              </motion.h2>
              <h3 className="text-xl lg:text-xl font-bold text-black mb-3 w-35 ml-1 leading-5 -mt-1">
                Years of Experience
              </h3>
              <p className="text-sm text-gray-600 mb-6 leading-5 w-46 ml-1">
                Over a decade of delivering reliable connectivity and smart
                solutions with unwavering commitment.
              </p>
              <Button
                variant="outline"
                size="sm"
                href="/about"
                className="border-2 text-black border-gray-300 w-fit px-6"
              >
                Our Journey
              </Button>
            </div>

            {/* Image */}
            <div className="relative">
              <Image
                src="/images/home/experience.png"
                alt="CCTV Solutions"
                fill
                className="object-contain object-bottom transition-transform duration-300"
              />
            </div>
          </motion.div>

          {/* Card 2: Future-Ready */}
          <motion.div
            className="relative grid grid-cols-2 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Content */}
            <div className="p-4 md:p-8 lg:p-10 flex flex-col justify-center order-2 md:order-1">
              <h3 className="text-xl lg:text-xl font-bold text-black mb-3 w-35 ml-1 leading-5 -mt-1">
                Future-Ready Infrastructure
              </h3>
              <p className="text-sm text-gray-600 mb-6 leading-5 w-46 ml-1">
                Built with next-gen fiber technology to support your business
                growth without limits.
              </p>
              <Button
                variant="outline"
                size="sm"
                href="/services"
                className="border-2 text-black border-gray-300 w-fit px-6"
              >
                Learn More
              </Button>
            </div>

            {/* Image */}
            <div className="relative order-2">
              <Image
                src="/images/home/infrastructure.png"
                alt="CCTV Solutions"
                fill
                className="object-contain object-bottom transition-transform duration-300"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
