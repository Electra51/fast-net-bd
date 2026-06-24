"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import Image from "next/image";

const products = [
  {
    image: "/images/products/fiber-cable.png",
    title: "Optical Fiber Cable",
    description:
      "High-quality fiber cable for ultra-fast and stable data transmission.",
  },
  {
    image: "/images/products/ethernet-cable.png",
    title: "Ethernet Cable (Cat 5e & 6)",
    description:
      "Reliable structured cabling for high-speed network performance.",
  },
  {
    image: "/images/products/rj45.png",
    title: "RJ45 Connector",
    description: "Premium connectors for secure and efficient connections.",
  },
  {
    image: "/images/products/onu.png",
    title: "ONU Device",
    description: "High-performance ONU for seamless fiber connectivity.",
  },
  {
    image: "/images/products/pigtail.png",
    title: "Pigtail",
    description:
      "Precision-engineered pigtail for low-loss and high-reliability.",
  },
  {
    image: "/images/products/patch-cord.png",
    title: "Patch Cord",
    description:
      "Durable patch cords for secure and stable network connections.",
  },
  {
    image: "/images/products/router.png",
    title: "Router",
    description:
      "Powerful routers for secure, reliable and high-speed connectivity.",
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
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const ProductsSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 lg:mb-12 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">
              Our Products
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              High-Quality Products.
              <br />
              Built for Performance.
            </h2>
          </div>
          <Button variant="ghost" size="md" href="/products">
            View All Products
          </Button>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 lg:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              className="bg-white rounded-xl p-4 lg:p-5 hover:shadow-lg hover:border-primary/20 border border-transparent transition-all duration-300 group cursor-pointer"
              whileHover={{ y: -5 }}
            >
              {/* Product Image */}
              <div className="relative h-24 lg:h-28 mb-4 flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={100}
                  height={100}
                  className="object-contain max-h-full group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <h3 className="text-sm lg:text-base font-bold text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem]">
                {product.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-4">
                {product.description}
              </p>

              {/* Arrow */}
              <motion.div
                className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary group-hover:text-white transition-colors"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
