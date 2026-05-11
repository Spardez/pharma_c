"use client";

import React from "react";
import peopleData from "@/data/people&culture.json";
import { motion } from "framer-motion";
import Image from "next/image";

const PeopleHero = () => {
  const { hero } = peopleData;

  return (
    <section className="relative h-[65vh] md:h-[80vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero.backgroundImage}
          alt="Service Hero"
          fill
          priority
          className="object-cover object-top"
          quality={90}
        />
         {/* Layer 1: Brand blue tint — #01A0E330 */}
      <div className="absolute inset-0" style={{ background: "#01A0E330" }} />
      {/* Layer 2: Directional gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(49.27deg, rgba(0, 0, 0, 0.54) 16.97%, rgba(102, 102, 102, 0) 36.61%)",
        }}
      />
      </div>

      <div className="relative z-20 container max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl text-left"
        >
          <h1 className="font-plus-jakarta text-white font-semibold text-base leading-6 md:text-lg md:leading-[26px] lg:text-xl lg:leading-7 mb-6">
            {hero.badge}
          </h1>
          <h1 className="font-plus-jakarta font-bold text-[32px] leading-[36px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] tracking-normal text-left text-white mb-6">
            {hero.title}
          </h1>
          <p className="font-satoshi text-white font-normal text-[16px] leading-[22px] sm:text-[18px] sm:leading-[24px] md:text-[18px] md:leading-[26px] tracking-normal max-w-3xl">
            {hero.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PeopleHero;
