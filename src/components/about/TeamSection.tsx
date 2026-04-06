"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";

const TeamSection = () => {
  const { team } = aboutData;

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-6 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center mb-12 md:mb-16"
      >
        <h2 className="text-black font-plus-jakarta font-medium text-[28px] leading-[28px] sm:text-[32px] sm:leading-[28px] md:text-[36px] md:leading-[28px] lg:text-[40px] lg:leading-[28px] tracking-normal text-center mb-4 md:mb-6">
          {team.title}
        </h2>
        <p className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-center max-w-2xl mx-auto">
          {team.description}
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-6xl mx-auto rounded-2xl md:rounded-[32px] overflow-hidden shadow-sm"
      >
        <Image 
          src={team.image} 
          alt="Our Team" 
          width={1200}
          height={600}
          className="w-full h-auto object-cover max-h-[400px] md:max-h-[600px]"
        />
      </motion.div>
    </section>
  );
};

export default TeamSection;

