// "use client";

// import { motion } from "framer-motion";
// import { Camera, ChevronRight, Home, Lock, Network, Phone } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { useState } from "react";

// const breadcrumbs = [
//   { label: "Home", href: "/" },
//   { label: "Products", href: "/products", current: true },
// ];

// const categories = [
//   { name: "All Products", icon: "", active: true },
//   { name: "CCTV Solutions", icon: Camera },
//   { name: "Smart Switch", icon: "" },
//   { name: "Smart Door Lock", icon: Lock },
//   { name: "IP Phone", icon: Phone },
//   { name: "Networking Devices", icon: Network },
// ];

// const ProductsHero = () => {
//   const [activeCategory, setActiveCategory] = useState("All Products");

//   return (
//     <section className="relative overflow-hidden bg-white pt-24 lg:pt-28 pb-12 lg:pb-16">
//       {/* Faint City Skyline */}
//       <div className="absolute inset-0 pointer-events-none">
//         <svg
//           className="absolute bottom-0 left-0 w-full h-[50%] opacity-[0.04]"
//           viewBox="0 0 1440 300"
//           preserveAspectRatio="none"
//           fill="currentColor"
//         >
//           <g>
//             <rect x="80" y="150" width="50" height="150" />
//             <rect x="160" y="100" width="60" height="200" />
//             <rect x="260" y="130" width="45" height="170" />
//             <rect x="340" y="70" width="55" height="230" />
//             <rect x="430" y="120" width="65" height="180" />
//             <rect x="530" y="60" width="50" height="240" />
//             <rect x="620" y="110" width="60" height="190" />
//             <rect x="720" y="50" width="55" height="250" />
//             <rect x="810" y="100" width="65" height="200" />
//             <rect x="910" y="80" width="50" height="220" />
//             <rect x="1000" y="130" width="60" height="170" />
//             <rect x="1090" y="60" width="55" height="240" />
//             <rect x="1180" y="110" width="65" height="190" />
//             <rect x="1280" y="90" width="50" height="210" />
//             <rect x="1370" y="120" width="60" height="180" />
//           </g>
//         </svg>
//       </div>

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Breadcrumb */}
//         <motion.nav
//           className="flex items-center gap-2 mb-6"
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4 }}
//         >
//           {breadcrumbs.map((crumb, index) => (
//             <div key={crumb.label} className="flex items-center gap-2">
//               {index > 0 && (
//                 <ChevronRight size={14} className="text-gray-400" />
//               )}
//               {crumb.current ? (
//                 <span className="text-sm font-medium text-primary">
//                   {crumb.label}
//                 </span>
//               ) : (
//                 <Link
//                   href={crumb.href}
//                   className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors"
//                 >
//                   <Home size={14} />
//                   {crumb.label}
//                 </Link>
//               )}
//             </div>
//           ))}
//         </motion.nav>

//         <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
//           {/* Left Content */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7, ease: "easeOut" }}
//           >
//             {/* Label */}
//             <div className="mb-5">
//               <span className="text-primary font-bold text-xs tracking-[0.2em] uppercase">
//                 Our Products
//               </span>
//               <motion.div
//                 className="mt-2 w-10 h-[2px] bg-primary"
//                 initial={{ scaleX: 0 }}
//                 animate={{ scaleX: 1 }}
//                 transition={{ delay: 0.4, duration: 0.5 }}
//                 style={{ originX: 0 }}
//               />
//             </div>

//             {/* Heading */}
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
//               Smart Products for
//               <br />
//               Smart{" "}
//               <span className="text-primary relative inline-block">
//                 Connectivity
//                 <motion.span
//                   className="absolute -bottom-1 left-0 w-full h-2 bg-primary/15 -z-10 rounded"
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{ delay: 0.8, duration: 0.7 }}
//                   style={{ originX: 0 }}
//                 />
//               </span>
//             </h1>

//             {/* Description */}
//             <p className="text-gray-600 text-base lg:text-lg leading-relaxed max-w-lg mb-8">
//               Explore our range of smart networking, security, communication and
//               automation products designed for homes and businesses.
//             </p>
//           </motion.div>

//           {/* Right Content - Products Image */}
//           <motion.div
//             className="relative"
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
//           >
//             {/* Red Circle */}
//             <motion.div
//               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] rounded-full bg-primary"
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
//             />

//             {/* Products Image */}
//             <motion.div
//               className="relative z-10"
//               initial={{ y: 30, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ duration: 0.8, delay: 0.5 }}
//             >
//               <Image
//                 src="/images/products/products-hero.png"
//                 alt="Smart Products - CCTV, Door Lock, IP Phone, Router"
//                 width={600}
//                 height={400}
//                 className="w-full h-auto object-contain drop-shadow-2xl"
//                 priority
//               />
//             </motion.div>

//             {/* White Platform Base */}
//             <motion.div
//               className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-5 lg:h-7 bg-gradient-to-b from-gray-100 to-gray-200 rounded-lg shadow-lg"
//               initial={{ scaleX: 0 }}
//               animate={{ scaleX: 1 }}
//               transition={{ duration: 0.6, delay: 0.7 }}
//               style={{ originX: 0.5 }}
//             />
//           </motion.div>
//         </div>

//         {/* Category Filter Tabs */}
//         <motion.div
//           className="mt-12 lg:mt-16 flex flex-wrap items-center gap-3"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.9, duration: 0.5 }}
//         >
//           {categories.map((cat, index) => (
//             <motion.button
//               key={cat.name}
//               onClick={() => setActiveCategory(cat.name)}
//               className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
//                 activeCategory === cat.name
//                   ? "bg-primary text-white shadow-lg shadow-primary/30"
//                   : "bg-white text-gray-700 border border-gray-200 hover:border-primary hover:text-primary"
//               }`}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 1 + index * 0.05 }}
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//             >
//               {/* <cat.icon size={16} /> */}
//               {cat.name}
//             </motion.button>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default ProductsHero;


"use client";

import Button from "@/Components/UI/Button";
import { motion } from "framer-motion";
import { Building2, Headphones, Shield, Wifi, Zap } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Wifi,
    title: "100% Fiber",
    description: "Pure Fiber Network",
  },
  {
    icon: Zap,
    title: "99% Uptime",
    description: "Reliable Connection",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Always Here For You",
  },
  {
    icon: Shield,
    title: "Secure Network",
    description: "Enterprise Grade Security",
  },
];

const ProductsHero = () => {
  return (
    <section className="relative h-min-screen flex items-center pt-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 md:py-14">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-7xl">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Tagline */}
            <motion.p
              className="text-primary font-bold text-sm lg:text-base mb-2 md:mb-4 tracking-tighter uppercase"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Our Products
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-5xl font-bold text-gray-900 leading-11 lg:leading-15 tracking-tighter mb-2 md:mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Smart Products for
              <span className="block">
               Smart{" "}
                <span className="text-primary relative inline-block">
                 Connectivity
                </span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-black text-base lg:text-lg mb-4.5 max-w-xs md:max-w-sm tracking-15"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
             Explore our range of smart networking, security, communication and
 automation products designed for homes and businesses.
            </motion.p>

         

         
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            {/* Main Hero Image */}
            <motion.div
              className="relative z-10"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <Image
                src="/images/product/hero.png"
                alt="Fastnet BD Router - Ultrafast Connectivity"
                width={1000}
                height={800}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>

          
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductsHero;
