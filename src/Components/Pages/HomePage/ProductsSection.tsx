"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import Image from "next/image";

const products = [
  {
    image: "/images/home/fiber-optic-cable.jpg",
    title: "Optical Fiber Cable",
    description:
      "High-quality fiber cable for ultra-fast and stable data transmission.",
  },
  {
    image: "/images/home/ethernet.jpg",
    title: "Ethernet Cable (Cat 5e & 6)",
    description:
      "Reliable structured cabling for high-speed network performance.",
  },
  {
    image: "/images/home/RJ-45.jpg",
    title: "RJ45 Connector",
    description: "Premium connectors for secure and efficient connections.",
  },
  {
    image: "/images/home/anu.jpg",
    title: "ONU Device",
    description: "High-performance ONU for seamless fiber connectivity.",
  },
  {
    image: "/images/home/pigtail.jpg",
    title: "Pigtail",
    description:
      "Precision-engineered pigtail for low-loss and high-reliability.",
  },
  {
    image: "/images/home/patch-cord.png",
    title: "Patch Cord",
    description:
      "Durable patch cords for secure and stable network connections.",
  },
  {
    image: "/images/home/router.png",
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
    <section className="pb-20 pt-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 lg:mb-12 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-primary font-semibold text-sm uppercase mb-2">
              Our Products
            </p>
            <h2 className="text-3xl lg:text-3xl font-bold text-black leading-9">
              High-Quality Products.
              <br />
              Built for Performance.
            </h2>
          </div>
          <Button
            variant="ghost"
            size="md"
            href="/products"
            className="text-black"
          >
            View All Products
          </Button>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 lg:gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              className="bg-white rounded-lg p-4 lg:p-4 hover:shadow-lg hover:border-primary/20 border border-gray-200 transition-all duration-300 group cursor-pointer"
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
              <h3 className="text-sm lg:text-base font-bold text-gray-900 mb-1 line-clamp-2 min-h-10 leading-5">
                {product.title}
              </h3>
              <p className="text-xs text-gray-600 line-clamp-2 mb-4">
                {product.description}
              </p>

              {/* Arrow */}
              <motion.div
                className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300 ml-auto"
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
