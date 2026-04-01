"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const BranchHero = () => {
  return (
    <section className="relative h-[65vh] md:h-[90vh] w-full flex flex-col justify-end text-left px-6 overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/branch/branchhero.png"
          alt="Pharmacy Hero"
          fill
          className="object-cover"
          priority
        />
        <div 
          className="absolute inset-0 bg-black/40 " 
          style={{ background: "linear-gradient(rgba(18, 40, 76, 0.4) 0%, rgba(18, 40, 76, 0.7) 100%)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-0">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl md:text-7xl font-semibold text-white mb-6 tracking-tight leading-tight font-plus-jakarta">
            Find Your Nearest Pharmacy
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl font-satoshi">
            60+ outlets in 6 Emirates, bringing healthcare closer
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BranchHero;
