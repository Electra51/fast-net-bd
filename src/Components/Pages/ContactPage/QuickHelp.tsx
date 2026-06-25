"use client";

import { motion } from "framer-motion";
import { ArrowRight, Headphones } from "lucide-react";

const faqs = [
  {
    question: "How can I check my connection status?",
    answer: "You can call us or use our customer portal.",
  },
  {
    question: "How can I pay my bill?",
    answer: "You can pay online or visit any authorized outlet.",
  },
  {
    question: "Do you offer 24/7 support?",
    answer: "Yes, our support team is available 24/7.",
  },
  {
    question: "Want to work with us?",
    answer: "We'd love to hear from you. Let's connect!",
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
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const QuickHelp = () => {
  return (
    <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto bg-gradient-to-br from-primary/5 via-white to-primary/5 rounded-2xl border border-primary/10 p-6 lg:p-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Left - Header */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 mb-4 lg:mb-6"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 0.3 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Headphones size={28} className="text-white" />
            </motion.div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              Quick Help
            </h2>
            <p className="text-sm text-gray-500">
              Find quick answers to common questions.
            </p>
          </div>

          {/* Right - FAQ Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {faqs.map((faq) => (
              <motion.a
                key={faq.question}
                href="/contact"
                className="bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md hover:border-primary/20 transition-all duration-300 group flex items-start justify-between gap-3"
                variants={itemVariants}
                whileHover={{ x: 4 }}
              >
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                    {faq.question}
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-primary flex-shrink-0 mt-1 group-hover:translate-x-1 transition-transform"
                />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default QuickHelp;