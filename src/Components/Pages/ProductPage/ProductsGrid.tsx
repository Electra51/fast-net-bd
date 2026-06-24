"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import {
  Camera,
  Check,
  Headphones,
  Lock,
  Network,
  Phone,
  Router,
} from "lucide-react";

const products = [
  {
    icon: "",
    title: "Smart Switch",
    // image:
    //   "https://images.unsplash.com/photo-1558002038-1055907df827?w=400&h=300&fit=crop",
    features: [
      "WiFi Connectivity",
      "Touch Control",
      "Voice Control (Alexa/Google)",
      "Schedule & Timer",
    ],
  },
  {
    icon: Lock,
    title: "Smart Door Lock",
    // image:
    //   "https://images.unsplash.com/photo-1558002038-1055907df827?w=400&h=300&fit=crop",
    features: [
      "Fingerprint Access",
      "Password Unlock",
      "RFID Card Access",
      "Mobile App Control",
    ],
  },
  {
    icon: Phone,
    title: "IP Phone",
    // image:
    //   "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop",
    features: [
      "HD Voice Quality",
      "Conference Calling",
      "PoE Support",
      "Call Recording",
    ],
  },
  {
    icon: Camera,
    title: "CCTV Camera",
    // image:
    //   "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=300&fit=crop",
    features: [
      "2MP / 5MP Resolution",
      "Night Vision",
      "Motion Detection",
      "Mobile Monitoring",
    ],
  },
  {
    icon: Network,
    title: "Network Switch",
    // image:
    //   "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
    features: [
      "High-Speed Connectivity",
      "Plug & Play",
      "Stable Performance",
      "Energy Efficient",
    ],
  },
  {
    icon: Router,
    title: "WiFi Router",
    // image:
    //   "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=300&fit=crop",
    features: [
      "High-Speed Internet",
      "Wide Coverage",
      "Dual Band Support",
      "Secure Network",
    ],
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
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const ProductsGrid = () => {
  return (
    <section className="pb-20 pt-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
            Our Products
          </h2>
          <motion.div
            className="w-10 h-0.75 bg-primary rounded-full mt-2"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ originX: 0 }}
          />
        </motion.div>

        {/* Products Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {products.map((product) => (
            <motion.div
              key={product.title}
              className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 hover:shadow-xl hover:border-primary/20 transition-all duration-500 group"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              {/* Product Image */}
              <div className="relative h-48 mb-6 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center">
                {/* <Image
                  src={product.image}
                  alt={product.title}
                  width={300}
                  height={200}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                /> */}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">
                {product.title}
              </h3>

              {/* Features */}
              <ul className="space-y-2.5 mb-6">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-sm text-gray-600"
                  >
                    <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check size={10} className="text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* View Details Button */}
              <Button
                variant="outline"
                size="md"
                fullWidth
                href="/products"
                className="group-hover:bg-primary group-hover:text-white group-hover:border-primary"
              >
                View Details
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA Banner */}
        <motion.div
          className="mt-16 lg:mt-20 bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-8 lg:p-10 border border-primary/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              {/* Icon */}
              <motion.div
                className="shrink-0 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Headphones size={28} className="text-white" />
              </motion.div>

              {/* Text */}
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">
                  Need Help Choosing the Right Product?
                </h3>
                <p className="text-sm text-gray-600">
                  Our experts are here to help you find the perfect solution.
                </p>
              </div>
            </div>

            {/* Button */}
            <Button
              variant="solid"
              size="lg"
              href="/contact"
              className="shrink-0"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsGrid;
