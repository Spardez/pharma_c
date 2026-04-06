"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";

const FounderBio = () => {
  const { biography } = aboutData;

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-black font-plus-jakarta font-medium text-[28px] leading-[28px] sm:text-[32px] sm:leading-[28px] md:text-[36px] md:leading-[28px] lg:text-[40px] lg:leading-[28px] tracking-normal text-center mb-4 md:mb-6"
        >
          {biography.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-black font-satoshi font-normal text-[16px] leading-[26px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-center max-w-2xl mx-auto"
        >
          {biography.description}
        </motion.p>
      </div>

      <div className="max-w-6xl mx-auto bg-[#F8FAFC] rounded-[32px] p-6 md:p-12 overflow-hidden shadow-sm border border-slate-50 text-center md:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Founder Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rounded-[24px] overflow-hidden aspect-[4/5] max-w-[400px] mx-auto md:max-w-none shadow-xl relative w-full min-h-[400px] md:min-h-[500px]"
          >
            <Image 
              src={biography.image} 
              alt={biography.name} 
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Bio Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col"
          >
            <h3 className="text-black font-plus-jakarta font-medium text-[24px] leading-[32px] sm:text-[26px] sm:leading-[34px] md:text-[28px] md:leading-[36px] lg:text-[30px] lg:leading-[38px] tracking-normal mb-2">
              {biography.name}
            </h3>
            <p className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[17px] sm:leading-[26px] md:text-[18px] md:leading-[28px] tracking-normal mb-6 md:mb-8">
              {biography.role}
            </p>
            <div className="space-y-4 md:space-y-6">
              {biography.bio.map((para: string, idx: number) => (
                <p key={idx} className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[17px] sm:leading-[26px] md:text-[18px] md:leading-[28px] tracking-normal">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderBio;

