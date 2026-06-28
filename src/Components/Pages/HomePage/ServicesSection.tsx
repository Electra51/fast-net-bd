"use client";

import { motion } from "framer-motion";
import { ArrowRight, Camera, Lock, Network, Phone, Wifi } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ServicesSection() {
  return (
    <section className="pb-12 lg:pb-20 pt-6 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -4 }}
            className="relative group overflow-hidden bg-white border border-gray-200 rounded-xl px-6 py-6 h-66 hover:shadow-lg hover:border-red-200 transition-all duration-300"
          >
            <div className="grid grid-cols-[10%_90%] justify-start items-start gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                <Wifi
                  size={18}
                  className="text-red-600 group-hover:text-white transition-colors duration-300"
                />
              </div>
              <div>
                <h3 className="text-base lg:text-lg font-bold text-black mb-2 w-25 leading-6">
                  Broadband Internet
                </h3>
                <p className="text-base text-gray-500 leading-relaxed max-w-lg w-45">
                  High-speed & reliable fiber internet for seamless
                  connectivity.
                </p>
              </div>
            </div>

            <div className="flex justify-end items-end mt-10">
              <Link
                href="/services"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-transparent border border-gray-300 text-gray-600 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-colors duration-300"
                aria-label="Learn more about Broadband Internet"
              >
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="relative group overflow-hidden bg-white border border-gray-200 rounded-xl px-6 py-6 h-66 hover:shadow-lg hover:border-red-200 transition-all duration-300"
          >
            <div className="grid grid-cols-[10%_90%] justify-start items-start gap-2.5">
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                <Network
                  size={18}
                  className="text-red-600 group-hover:text-white transition-colors duration-300"
                />
              </div>
              <div>
                <h3 className="text-base lg:text-lg font-bold text-black mb-2 w-25 leading-6">
                  Corporate Network
                </h3>
                <p className="text-base text-gray-500 leading-relaxed mb-10.5 w-45">
                  Secure, scalable & high-performance network solutions.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-transparent border border-gray-300 text-gray-600 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-colors duration-300"
                  aria-label="Learn more about Corporate Network"
                >
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <motion.div
              className="w-32 h-32 relative ml-auto -mt-26"
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <Image
                src="/images/home/corporate.png"
                alt="Corporate Network"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </motion.div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="relative group overflow-hidden bg-white border border-gray-200 rounded-xl px-6 py-6 h-66 hover:shadow-lg hover:border-red-200 transition-all duration-300"
          >
            <div className="flex justify-start items-start gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                <Camera
                  size={18}
                  className="text-red-600 group-hover:text-white transition-colors duration-300"
                />
              </div>
              <div>
                <h3 className="text-base lg:text-lg font-bold text-black mb-2  w-25 leading-6">
                  CCTV Solutions
                </h3>
                <p className="text-base text-gray-500 leading-relaxed  mb-10.5 w-45">
                  Advanced surveillance systems for 24/7 protection.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-transparent border border-gray-300 text-gray-600 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-colors duration-300"
                  aria-label="Learn more about CCTV Solutions"
                >
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <motion.div
              className="w-32 h-32 relative ml-auto -mt-29"
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <Image
                src="/images/home/cctv.png"
                alt="CCTV Solutions"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </motion.div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="relative group overflow-hidden bg-white border border-gray-200 rounded-xl px-6 py-6 h-66 hover:shadow-lg hover:border-red-200 transition-all duration-300"
          >
            <div className="flex justify-start items-start gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                <Lock
                  size={18}
                  className="text-red-600 group-hover:text-white transition-colors duration-300"
                />
              </div>
              <div>
                <h3 className="text-base lg:text-lg font-bold text-black mb-2  w-25 leading-6">
                  Door Lock Solutions
                </h3>
                <p className="text-base text-gray-500 leading-relaxed  mb-10.5 w-45">
                  Smart & secure door lock systems for modern business safety.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-transparent border border-gray-300 text-gray-600 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-colors duration-300"
                  aria-label="Learn more about Door Lock Solutions"
                >
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <motion.div
              className="w-36 h-36 relative ml-auto -mt-38"
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <Image
                src="/images/home/doorlock.png"
                alt="Door Lock Solutions"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </motion.div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="relative group overflow-hidden bg-white border border-gray-200 rounded-xl px-6 py-6 h-66 hover:shadow-lg hover:border-red-200 transition-all duration-300 lg:col-span-2"
          >
            <div className="flex justify-start items-start gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                <Phone
                  size={18}
                  className="text-red-600 group-hover:text-white transition-colors duration-300"
                />
              </div>
              <div>
                <h3 className="text-base lg:text-lg font-bold text-black mb-2">
                  IP Phone Service
                </h3>
                <p className="text-base text-gray-500 leading-relaxed mb-12.5 w-55">
                  Crystal clear communication with reliable IP phone solutions
                  for your business.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-transparent border border-gray-300 text-gray-600 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-colors duration-300"
                  aria-label="Learn more about IP Phone Service"
                >
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <motion.div
              className="w-40 md:w-66 h-66 relative ml-auto -mt-44 md:-mt-54"
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <Image
                src="/images/home/IP-phone.png"
                alt="IP Phone Service"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
