"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, ExternalLink } from "lucide-react";


const OfficeMap = () => {
  return (
    <motion.div
      className="bg-white border border-gray-100 rounded-2xl p-6 lg:p-10 flex flex-col h-full"
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          Our Office
        </h2>
        <p className="text-sm text-gray-500">
          Visit our office for any inquiries or assistance.
        </p>
      </div>

      {/* Map Container */}
      <div className="relative flex-1 rounded-xl overflow-hidden bg-gray-100 mb-6 min-h-[300px]">
        {/* Map Background (Dummy) */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200">
          {/* Street Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 300">
            <line x1="0" y1="50" x2="400" y2="50" stroke="#d1d5db" strokeWidth="2" />
            <line x1="0" y1="120" x2="400" y2="120" stroke="#d1d5db" strokeWidth="2" />
            <line x1="0" y1="200" x2="400" y2="200" stroke="#d1d5db" strokeWidth="2" />
            <line x1="0" y1="260" x2="400" y2="260" stroke="#d1d5db" strokeWidth="2" />
            <line x1="80" y1="0" x2="80" y2="300" stroke="#d1d5db" strokeWidth="2" />
            <line x1="180" y1="0" x2="180" y2="300" stroke="#d1d5db" strokeWidth="2" />
            <line x1="280" y1="0" x2="280" y2="300" stroke="#d1d5db" strokeWidth="2" />
            <line x1="360" y1="0" x2="360" y2="300" stroke="#d1d5db" strokeWidth="2" />
            
            {/* Street Names */}
            <text x="100" y="45" fontSize="8" fill="#9ca3af">Road-29</text>
            <text x="200" y="115" fontSize="8" fill="#9ca3af">Uttara Sector 7</text>
            <text x="50" y="195" fontSize="8" fill="#9ca3af">Sector-7</text>
            <text x="290" y="255" fontSize="8" fill="#9ca3af">Dhaka-1230</text>
          </svg>
        </div>

        {/* Location Card */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-xl p-4 lg:p-5 max-w-[260px] z-10 border border-gray-100"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <MapPin size={20} className="text-white" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">Fastnet BD</h4>
              <p className="text-xs text-gray-600 font-medium">House-19, Road-29</p>
              <p className="text-xs text-gray-500">Sector-7, Uttara, Dhaka-1230</p>
            </div>
          </div>
        </motion.div>

        {/* Pin Pulse */}
        <motion.div
          className="absolute top-1/2 left-[35%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary z-0"
          animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {/* Get Directions Button */}
      <motion.a
        href="https://maps.google.com/?q=Uttara+Sector+7+Dhaka"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-all duration-300 group"
        whileHover={{ x: 4 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
            <Navigation size={18} className="text-primary group-hover:text-white transition-colors duration-300" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900">Get Directions</h4>
            <p className="text-xs text-gray-500">Open in Google Maps</p>
          </div>
        </div>
        <ExternalLink size={16} className="text-gray-400 group-hover:text-primary transition-colors" />
      </motion.a>
    </motion.div>
  );
};

export default OfficeMap;