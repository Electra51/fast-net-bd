"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CreditCard, Phone, X } from "lucide-react";
import Image from "next/image";
import Swal from "sweetalert2";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string | null;
  navLinks: { name: string; href: string }[];
}

const MobileMenu = ({
  isOpen,
  onClose,
  navLinks,
  currentPath,
}: MobileMenuProps) => {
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
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <Image
                src="/images/home/logo1.png"
                alt="Fastnet BD Logo"
                width={100}
                height={32}
                className="object-contain"
              />
              <motion.button
                onClick={onClose}
                className="p-2 rounded-full bg-gray-100 hover:bg-primary hover:text-white transition-colors duration-300"
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            <nav className="px-5 py-4">
              <ul className="space-y-1">
                {navLinks.map((link, index) => {
                  const isActive = currentPath === link.href;
                  return (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <a
                        href={link.href}
                        className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                          isActive
                            ? "bg-primary/10 text-primary border-l-4 border-primary"
                            : "text-gray-700 hover:bg-gray-50 hover:text-primary hover:pl-5"
                        }`}
                        onClick={onClose}
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mx-5 border-t border-gray-100" />

            <motion.div
              className="px-5 py-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <a
                href="tel:09614620252"
                className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary/5 transition-colors duration-300 group"
              >
                <div className="p-2.5 rounded-full bg-primary/10 group-hover:bg-primary transition-colors duration-300">
                  <Phone
                    size={18}
                    className="text-primary group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    09614 620 252
                  </p>
                  <p className="text-xs text-gray-500">24/7 Support</p>
                </div>
              </a>
            </motion.div>

            <motion.div
              className="px-5 pb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <button
                onClick={handlePayBill}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary-dark transition-colors duration-300 shadow-lg shadow-primary/25"
              >
                <CreditCard size={18} />
                Pay Bill
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
