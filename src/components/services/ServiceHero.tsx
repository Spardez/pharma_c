"use client";

import React from "react";
import servicesData from "@/data/services.json";
import { motion } from "framer-motion";
import Image from "next/image";

const ServiceHero = () => {
  const { hero } = servicesData;

  return (
    <section className="relative h-[65vh] md:h-[80vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero.backgroundImage}
          alt="Service Hero"
          fill
          priority
          className="object-cover object-center"
          quality={90}
        />
        <div className="absolute inset-0 bg-black/60 md:bg-black/40 z-10" />
      </div>

      <div className="relative z-20 container max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl text-left"
        >
          <h1 className="font-plus-jakarta font-bold text-[32px] leading-[36px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] tracking-normal text-left text-white mb-6">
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

export default ServiceHero;
