"use client";

import { motion } from "framer-motion";
import { Antenna, Rocket, Users, Wifi } from "lucide-react";
import Image from "next/image";

const timeline = [
  {
    year: "2015",
    icon: Rocket,
    title: "The Beginning",
    description:
      "Started our journey with a vision to bring high-speed internet to more people.",
  },
  {
    year: "2018",
    icon: Antenna,
    title: "Expanding Connectivity",
    description:
      "Expanded our network to multiple cities and thousands of homes and businesses.",
  },
  {
    year: "2021",
    icon: Wifi,
    title: "Smarter Solutions",
    description:
      "Introduced smart solutions and 24/7 support to enhance user experience.",
  },
  {
    year: "2024 & Beyond",
    icon: Users,
    title: "Stronger Together",
    description:
      "Continuing to innovate and expand to connect every corner of Bangladesh.",
  },
];

const OurStory = () => {
  return (
    <section className="py-12 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Label */}
            <div className="mb-5">
              <span className="text-primary font-bold text-xs tracking-[0.2em] uppercase">
                Our Story
              </span>
              <motion.div
                className="mt-2 w-10 h-[2px] bg-primary"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                style={{ originX: 0 }}
              />
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              Built on Trust.
              <br />
              Driven by <span className="text-primary">Innovation.</span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Fastnet was founded with a simple belief — everyone deserves fast,
              reliable, and affordable internet.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              From day one, we've focused on using the latest technology and
              delivering exceptional service to help our customers stay
              connected and ahead.
            </p>

            {/* Server Room Image */}
            <motion.div
              className="relative rounded-2xl overflow-hidden shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <Image
                src="/about/server-room.png"
                alt="Fastnet BD Server Room"
                width={600}
                height={380}
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right Timeline */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Vertical Line */}
            <div className="absolute left-6 top-2 bottom-2 w-px bg-gray-200" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  className="relative flex gap-6"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                >
                  {/* Icon Circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <motion.div
                      className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <item.icon size={22} className="text-primary" />
                    </motion.div>
                    {/* Red Dot on Line */}
                    <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-3 h-3 rounded-full bg-primary border-2 border-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <span className="text-primary font-bold text-sm">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
