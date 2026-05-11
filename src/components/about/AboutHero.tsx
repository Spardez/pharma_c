"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";

const AboutHero = () => {
  const { hero } = aboutData;

  return (
    <section className="relative h-[65vh] md:h-[80vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero.backgroundImage}
          alt="About Pharm C"
          fill
          priority
          className="object-cover"
          quality={90}
        />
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
 
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-3xl text-left"
        >
          <h1 className="text-white font-bold text-[30px] leading-[40px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] tracking-normal text-start mb-6 font-plus-jakarta">
            {hero.title}
          </h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-white/90 font-normal text-[16px] leading-[22px] sm:text-[18px] sm:leading-[24px] md:text-[18px] md:leading-[26px] tracking-normal max-w-xl font-satoshi"
          >
            {hero.description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;

