"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    value: "09614 620 252",
    description: "24/7 Support",
    href: "tel:09614620252",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "info@fastnetbd.com",
    description: "We reply within 24h",
    href: "mailto:info@fastnetbd.com",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: "House-19, Road-29, Sector-7,",
    description: "Uttara, Dhaka-1230",
    href: "#",
  },
  {
    icon: Clock,
    title: "Support Hours",
    value: "24 Hours / 7 Days",
    description: "We're always here",
    href: "#",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const ContactInfoCards = () => {
  return (
    <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {contactInfo.map((info) => (
          <motion.a
            key={info.title}
            href={info.href}
            className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group flex items-start gap-4"
            variants={itemVariants}
            whileHover={{ y: -4 }}
          >
            {/* Icon */}
            <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
              <info.icon
                size={20}
                className="text-primary group-hover:text-white transition-colors duration-300"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold text-gray-900 mb-1">
                {info.title}
              </h3>
              <p className="text-sm font-semibold text-gray-900 mb-0.5 truncate">
                {info.value}
              </p>
              <p className="text-xs text-gray-500">{info.description}</p>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
};

export default ContactInfoCards;