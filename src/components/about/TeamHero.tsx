"use client";

import React from "react";
import teamData from "@/data/team.json";
import { motion } from "framer-motion";
import Image from "next/image";

const TeamHero = () => {
  const { hero } = teamData;

  return (
    <section className="relative h-[65vh] md:h-[80vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 bg-[#333131]">
        <div className=" lg:hidden">
        <Image
          src={hero.mobileBackgroundImage}
          alt="Team Hero"
          fill
          priority
          className="object-contain object-top"
          quality={90}
        />
        </div>
        <div className=" hidden lg:block">
        <Image
          src={hero.backgroundImage}
          alt="Team Hero"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        </div>
        {/* Layer 1: Dark semi-transparent base — #00000036 */}
        <div className="absolute inset-0" style={{ background: "#00000036" }} />
        {/* Layer 2: Brand blue tint — #01A0E333 */}
        <div className="absolute inset-0" style={{ background: "#01A0E333" }} />
        {/* Layer 3: Directional gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(61.04deg, rgba(0, 0, 0, 0.24) 9.48%, rgba(102, 102, 102, 0.24) 41.56%)",
          }}
        />
        {/* Layer 4: Final dark veil — #00000033 */}
        <div className="absolute inset-0" style={{ background: "#00000033" }} />
      </div>

      <div className="relative z-20 container max-w-7xl mx-auto px-6 w-full">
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
