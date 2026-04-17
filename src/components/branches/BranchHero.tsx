"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const BranchHero = () => {
  return (
    <section className="relative h-[65vh] md:h-[80vh] w-full flex flex-col justify-end text-left px-6 overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/branch/branchhero.webp"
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
          className="max-w-4xl"
        >
          <h1 className="font-plus-jakarta font-bold text-[32px] leading-[36px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] tracking-normal text-left text-white mb-6">
            Find Your Nearest Pharmacy
          </h1>
          <p className="font-satoshi text-white font-normal text-[14px] leading-[22px] sm:text-[16px] sm:leading-[24px] md:text-[18px] md:leading-[26px] tracking-normal max-w-2xl">
            10+ outlets strategically located to ensure expert care is always within reach.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BranchHero;
