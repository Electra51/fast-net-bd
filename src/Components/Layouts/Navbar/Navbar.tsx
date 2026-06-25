"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { CreditCard, Menu, Phone } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/service" },
  { name: "Packages", href: "/package" },
  { name: "Product", href: "/product" },
  { name: "Coverage", href: "/coverage" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const handlePayBill = () => {
    Swal.fire({
      icon: "success",
      title: "Redirecting to Pay Bill...",
      text: "Please wait while we redirect you to the payment page.",
      timer: 2000,
      showConfirmButton: false,
      background: "#1a1a2e",
      color: "#fff",
      customClass: {
        popup: "rounded-xl",
      },
    });
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 xs:px-8 md:px-12 lg:px-10 xl:px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <motion.a
              href="/"
              className="flex items-center"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Image
                src="/images/home/logo1.png"
                alt="Fastnet BD Logo"
                width={120}
                height={40}
                className="object-contain h-8 w-auto md:h-9 lg:h-10 xl:h-12"
                priority
              />
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0 xl:gap-1">
              {navLinks.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    className={`relative px-2.5 xl:px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 group ${
                      isActive
                        ? "text-primary"
                        : "text-black hover:text-primary"
                    }`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {link.name}
                    {/* Active / Hover Indicator */}
                    {/* <motion.span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.75 rounded-full bg-primary ${
                        isActive ? "w-10" : "w-0 group-hover:w-10"
                      }`}
                      layoutId="navbar-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    /> */}
                  </motion.a>
                );
              })}
            </nav>

            {/* Right Side - Phone & Pay Bill */}
            <div className="hidden lg:flex items-center gap-4">
              <motion.a
                href="tel:09614620252"
                className="flex items-center gap-2.5 group"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="relative">
                  <div className="p-2 xl:p-2.5 rounded-full bg-primary/10 group-hover:bg-primary transition-all duration-300">
                    <Phone
                      size={14}
                      className="text-primary group-hover:text-white transition-colors duration-300"
                    />
                  </div>

                  <motion.span
                    className="absolute inset-0 rounded-full bg-primary/30"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold xl:font-bold text-black leading-tight">
                    09614 620 252
                  </span>
                  <span className="text-[10px] text-gray-500 font-medium">
                    24/7 Support
                  </span>
                </div>
              </motion.a>

              <div className="w-px h-10 bg-gray-200" />

              <motion.button
                onClick={handlePayBill}
                className="flex items-center gap-2 px-3 xl:px-5 py-2 xl:py-2.5 rounded-md xl:rounded-lg bg-primary text-white text-[12px] xl:text-sm font-medium xl:font-semibold hover:bg-primary-dark transition-all duration-300 shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/30"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <CreditCard size={16} />
                Pay Bill
              </motion.button>
            </div>

            {/* Mobile Hamburger */}
            <motion.button
              className="lg:hidden p-2.5 rounded-md bg-[#fdf5f7] border border-primary/10 hover:bg-primary/10 transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(true)}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Menu size={22} className="text-primary" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navLinks={navLinks}
        currentPath={pathname}
      />
    </>
  );
};

export default Navbar;
