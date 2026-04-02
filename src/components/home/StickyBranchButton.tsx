"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPinned } from "lucide-react";
import Link from "next/link";

const StickyBranchButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolling past the Hero section (roughly 700px)
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ duration: 0.4, ease: "backOut" }}
          className="fixed bottom-8 right-6 md:bottom-12 md:right-10 z-[100]"
        >
          <Link
            href="/branches"
            className="flex items-center gap-3 bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-[18px] pl-2 pr-6 py-2 cursor-pointer transition-all duration-300 hover:scale-[1.05] hover:bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] group active:scale-95"
          >
            <div className="w-10 h-10 rounded-[12px] bg-[#1a6bbf] flex items-center justify-center text-white shadow-lg shadow-[#1a6bbf]/30 group-hover:rotate-6 transition-transform">
              <MapPinned className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-[#1a6bbf] uppercase tracking-wider mb-0.5">Find Us</span>
              <span className="text-[14px] font-bold text-[#1a2e5a] whitespace-nowrap">View our Branches</span>
            </div>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyBranchButton;
