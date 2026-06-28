"use client";

import { motion } from "framer-motion";
import {
  ChevronRight,
  Headphones,
  Heart,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import Swal from "sweetalert2";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Packages", href: "/packages" },
  { name: "Coverage", href: "/coverage" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const contactInfo = [
  {
    icon: Phone,
    label: "09614 620 252",
    description: "24/7 Support",
    href: "tel:09614620252",
  },
  {
    icon: Mail,
    label: "info@fastnetbd.com",
    description: "We reply as soon as possible",
    href: "mailto:info@fastnetbd.com",
  },
  {
    icon: MapPin,
    label: "House-09, Road-29, Sector-7,",
    description: "Uttara, Dhaka-1230, Bangladesh",
    href: "#",
  },
  {
    icon: Headphones,
    label: "24/7 Support",
    description: "Always here for you",
    href: "#",
  },
];

const socialLinks = [
  { name: "Facebook", href: "#", icon: FaFacebookF },
  { name: "LinkedIn", href: "#", icon: FaLinkedinIn },
  { name: "YouTube", href: "#", icon: FaYoutube },
  { name: "Instagram", href: "#", icon: FaInstagram },
];

const paymentLogos = ["/footer1.png", "/footer2.png"];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your email address.",
        background: "#1a1a2e",
        color: "#fff",
        customClass: { popup: "rounded-xl" },
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Subscribed Successfully!",
      text: "Thank you for subscribing to our newsletter.",
      background: "#1a1a2e",
      color: "#fff",
      customClass: { popup: "rounded-xl" },
    });
    setEmail("");
  };

  return (
    <footer className="bg-[#0a0a0a] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6">
              <Image
                src="/images/home/logo2.png"
                alt="Fastnet BD Logo"
                width={140}
                height={50}
                className="object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              We provide ultra-fast fiber internet and smart network solutions
              to empower businesses and drive innovation across Bangladesh.
            </p>
            <div className="w-12 h-0.5 bg-primary mb-6" />

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary flex items-center justify-center transition-all duration-300 group"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -3 }}
                    aria-label={social.name}
                  >
                    <Icon className="text-gray-400 group-hover:text-white transition-colors text-lg" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-primary" />
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-300 group"
                  >
                    <ChevronRight
                      size={16}
                      className="text-primary opacity-0 group-hover:opacity-100 transition-opacity -ml-5"
                    />
                    <span className="group-hover:translate-x-1 transition-transform">
                      {link.name}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Contact Info
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-primary" />
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.li
                  key={index}
                  className="flex gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <div className="shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <info.icon size={14} className="text-primary" />
                  </div>
                  <div>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-sm font-medium text-white hover:text-primary transition-colors block"
                      >
                        {info.label}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-white block">
                        {info.label}
                      </span>
                    )}
                    <p className="text-xs text-gray-400 mt-0.5">
                      {info.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Follow Us & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Follow Us */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-6 relative inline-block">
                Follow Us
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-primary" />
              </h3>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary flex items-center justify-center transition-all duration-300 group"
                      whileHover={{ scale: 1.1, y: -3 }}
                      aria-label={social.name}
                    >
                      <Icon className="text-gray-400 group-hover:text-white transition-colors text-lg" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Stay Updated */}
            <div>
              <h3 className="text-lg font-bold mb-3 relative inline-block">
                Stay Updated
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-primary" />
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                Subscribe to get the latest updates and offers from Fastnet BD.
              </p>
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 pr-12 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
                <motion.button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-primary hover:bg-primary-dark rounded-md flex items-center justify-center transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send size={16} className="text-white" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Payment Methods & Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Payment Methods */}
          <div className="mb-6">
            <span className="text-sm text-gray-400 mr-4 mb-3 inline-block">
              We Accept
            </span>
            <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <div className="flex justify-normal items-center w-full">
                <Image
                  src={"/footer1.png"}
                  alt={""}
                  width={480}
                  height={24}
                  className="w-full h-full object-contain"
                />
                <Image
                  src={"/footer2.png"}
                  alt={""}
                  width={480}
                  height={24}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="shrink-0 h-8 px-3 bg-[#ea1d25]/20 rounded-md flex items-center justify-center ml-2">
                <span className="text-xs font-bold text-primary whitespace-nowrap">
                  SSL COMMERZ
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 pt-4 border-t border-white/5">
            <p>© 2024 Fastnet BD. All Rights Reserved.</p>
            <p className="flex items-center gap-2">
              Designed with
              <Heart size={14} className="text-primary fill-primary" />
              for Better Connectivity
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
