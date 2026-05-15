"use client";

import React from "react";
import teamData from "@/data/team.json";
import { motion } from "framer-motion";
import Image from "next/image";

const TeamHero = () => {
  const { hero } = teamData;

  return (
    <section className="relative min-h-[65vh] lg:h-[80vh] flex flex-col lg:justify-end overflow-hidden bg-[#26313a]">
      {/* Background Image Container */}
      <div className="relative lg:absolute lg:inset-0 z-0">
        {/* Mobile/Tablet Image - Stacked */}
        <div className="relative w-full aspect-[16/13] lg:hidden">
        <Image
          src={hero.mobileBackgroundImage}
          alt="Team Hero"
          fill
          priority
          className="object-cover object-top"
          quality={90}
        />
        </div>
        <div className=" hidden lg:block absolute inset-0">
        <Image
          src={hero.backgroundImage}
          alt="Team Hero"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        </div>
      <div className="hidden lg:block">
        {/* Layer 1: Dark semi-transparent base — #0000001A */}
        <div className="absolute inset-0" style={{ background: "#0000001A" }} />
        {/* Layer 2: Brand blue tint — #01A0E31A */}
        <div className="absolute inset-0" style={{ background: "#01A0E31A" }} />
        {/* Layer 3: Directional gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(61.04deg, rgba(0, 0, 0, 0.12) 9.48%, rgba(102, 102, 102, 0.12) 41.56%)",
          }}
        />
        {/* Layer 4: Final dark veil — #0000001A */}
        <div className="absolute inset-0" style={{ background: "#0000001A" }} />
      </div>
      </div>

      <div className="relative z-20 container max-w-7xl mx-auto px-6 py-12 lg:pb-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl text-left"
        >
          <h1 className="font-plus-jakarta font-bold text-[32px] leading-[36px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] tracking-normal text-left text-white mb-4">
            {hero.title}
          </h1>
          <p className="font-satoshi text-white font-normal text-[16px] leading-[22px] sm:text-[16px] sm:leading-[24px] md:text-[20px] md:leading-[26px] tracking-normal max-w-2xl">
            {hero.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamHero;
