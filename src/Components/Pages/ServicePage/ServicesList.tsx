"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Camera,
  ChevronDown,
  Cpu,
  Globe,
  Headphones,
  LayoutGrid,
  Lock,
  Network,
  Phone,
  Settings,
  ShieldCheck,
  UserCircle,
  Wifi,
} from "lucide-react";
import { useState } from "react";

const categories = [
  { name: "All Services", icon: LayoutGrid, active: true },
  { name: "Internet Solutions", icon: Globe },
  { name: "Network Solutions", icon: Network },
  { name: "Security Solutions", icon: ShieldCheck },
  { name: "Smart Solutions", icon: Cpu },
  { name: "Business Solutions", icon: Briefcase },
  { name: "Support & Maintenance", icon: Headphones },
];

const services = [
  {
    icon: Wifi,
    title: "Broadband Internet Solution",
    description:
      "High-speed & reliable internet for businesses with 99% uptime and reliable performance.",
    // image:
    //   "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=250&fit=crop",
  },
  {
    icon: Network,
    title: "Corporate Network Solution",
    description:
      "Secure, scalable, and high-performance network solutions designed for your business.",
    // image:
    //   "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop",
  },
  {
    icon: Camera,
    title: "CCTV & Surveillance Solution",
    description:
      "Advanced surveillance systems for 24/7 protection and monitoring.",
    // image:
    //   "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=250&fit=crop",
  },
  {
    icon: Lock,
    title: "Door Lock and Access Control Solution",
    description:
      "Smart and secure access control systems for modern businesses.",
    // image:
    //   "https://images.unsplash.com/photo-1558002038-1055907df827?w=400&h=250&fit=crop",
  },
  {
    icon: Phone,
    title: "IP Phone Service Solution",
    description:
      "Crystal clear communication with reliable IP phone solutions for your business.",
    // image:
    //   "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=250&fit=crop",
  },
  {
    icon: Settings,
    title: "Support & Maintenance Solution",
    description:
      "24/7 technical support and maintenance to keep your network running smoothly.",
    // image:
    //   "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400&h=250&fit=crop",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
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

const ServicesList = () => {
  const [activeCategory, setActiveCategory] = useState("All Services");

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Left Sidebar */}
          <aside className="space-y-6">
            {/* Explore Services */}
            <motion.div
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                Explore Services
              </h3>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat.name}>
                    <button
                      onClick={() => setActiveCategory(cat.name)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 group ${
                        activeCategory === cat.name
                          ? "bg-primary/10 text-primary"
                          : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <cat.icon
                          size={18}
                          className={
                            activeCategory === cat.name
                              ? "text-primary"
                              : "text-gray-400 group-hover:text-primary"
                          }
                        />
                        {cat.name}
                      </span>
                      {activeCategory === cat.name && (
                        <ArrowRight size={16} className="text-primary" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Need Custom Solution CTA */}
            <motion.div
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-base font-bold text-gray-900 mb-2">
                Need Custom Solution?
              </h4>
              <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                Let's build a solution tailored to your business needs.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all duration-300 group"
              >
                Talk to Our Experts
                <UserCircle size={18} className="text-primary" />
              </a>
            </motion.div>
          </aside>

          {/* Right Content */}
          <div>
            {/* Header */}
            <motion.div
              className="flex items-center justify-between mb-8"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                  Our Services
                </h2>
                <motion.div
                  className="w-10 h-[3px] bg-primary rounded-full mt-2"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  style={{ originX: 0 }}
                />
              </div>
              <div className="relative">
                <select className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-primary cursor-pointer">
                  <option>Sort By</option>
                  <option>Name A-Z</option>
                  <option>Most Popular</option>
                  <option>Newest</option>
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
              </div>
            </motion.div>

            {/* Services List */}
            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  className="bg-white rounded-2xl border border-gray-100 p-5 lg:p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-500 group"
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-5">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                      <service.icon
                        size={24}
                        className="text-primary group-hover:text-white transition-colors duration-300"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-gray-900 mb-1.5 group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Contact Button */}
                    <div className="flex-shrink-0">
                      <Button
                        variant="solid"
                        size="sm"
                        href="/contact"
                        className="whitespace-nowrap"
                      >
                        Contact Us
                      </Button>
                    </div>

                    {/* Image */}
                    <div className="hidden lg:block flex-shrink-0 w-48 h-28 rounded-xl overflow-hidden bg-gray-100">
                      {/* <Image
                        src={service.image}
                        alt={service.title}
                        width={200}
                        height={120}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      /> */}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
