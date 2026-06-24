"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Lock, Network, Phone, Wifi } from "lucide-react";
import Image from "next/image";

const services = [
  {
    icon: Wifi,
    title: "Broadband Internet",
    description:
      "High-speed & reliable fiber internet for seamless connectivity.",
    image: null,
    span: "col-span-1",
  },
  {
    icon: Network,
    title: "Corporate Network",
    description: "Secure, scalable & high-performance network solutions.",
    image: null,
    span: "col-span-1",
  },
  {
    icon: Camera,
    title: "CCTV Solutions",
    description: "Advanced surveillance systems for 24/7 protection.",
    image: "/images/services/cctv.png",
    span: "col-span-1",
  },
  {
    icon: Lock,
    title: "Door Lock Solutions",
    description: "Smart & secure door lock systems for modern business safety.",
    image: "/images/services/door-lock.png",
    span: "col-span-1",
  },
  {
    icon: Phone,
    title: "IP Phone Service",
    description:
      "Crystal clear communication with reliable IP phone solutions for your business.",
    image: "/images/services/ip-phone.png",
    span: "col-span-2",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const ServicesSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`relative bg-white border border-gray-100 rounded-2xl p-6 lg:p-8 hover:shadow-xl hover:border-primary/20 transition-all duration-500 group overflow-hidden ${
                service.span === "col-span-2" ? "md:col-span-2" : ""
              }`}
              whileHover={{ y: -5 }}
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex flex-col h-full">
                {/* Top Row: Icon + Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <service.icon
                      size={22}
                      className="text-primary group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-1">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Image (if exists) */}
                {service.image && (
                  <div className="mt-4 flex justify-end">
                    <motion.div
                      className="w-32 h-32 lg:w-40 lg:h-40 relative"
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                    </motion.div>
                  </div>
                )}

                {/* Bottom Arrow Button */}
                <div className="mt-auto pt-4">
                  <Button
                    variant="solid"
                    size="sm"
                    className="rounded-full w-10 h-10 !px-0 !py-0"
                    href="/services"
                  >
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
