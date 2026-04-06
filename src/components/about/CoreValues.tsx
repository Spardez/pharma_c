"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";

const CoreValues = () => {
  const { coreValues } = aboutData;

  return (
    <section id="core-values" className="bg-[#162544] py-16 md:py-24 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        
        {/* Left Side: Title and Intro */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col text-center lg:text-left"
        >
          <h2 className="text-white font-plus-jakarta font-medium text-[28px] leading-[28px] sm:text-[32px] sm:leading-[32px] md:text-[36px] md:leading-[36px] lg:text-[40px] lg:leading-[28px] tracking-normal mb-6 md:mb-8 text-center lg:text-left">
            {coreValues.title}
          </h2>
          <p className="text-white font-satoshi font-normal text-[16px] leading-[26px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal max-w-md mx-auto lg:mx-0">
            {coreValues.description}
          </p>
        </motion.div>

        {/* Right Side: Grid of Values and Image */}
        <div className="flex flex-col gap-10 md:gap-12">
          {/* Values Grid */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={{
              initial: {},
              animate: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-8 md:gap-y-12"
          >
            {coreValues.items.map((item: any, idx: number) => (
              <motion.div 
                key={idx}
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5 }}
                className="flex flex-col text-center sm:text-left group"
              >
                <span className="text-[#00A1E4] text-base md:text-lg font-bold mb-3 md:mb-4 group-hover:scale-110 origin-left transition-transform duration-300 inline-block">
                  {item.id}
                </span>
                <h3 className="text-white font-plus-jakarta font-medium text-[20px] leading-[28px] sm:text-[22px] sm:leading-[30px] md:text-[24px] md:leading-[32px] tracking-normal mb-2 md:mb-3">
                  {item.title}
                </h3>
                <p className="text-white font-satoshi font-normal text-[16px] leading-[26px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Image */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full rounded-[24px] overflow-hidden shadow-2xl md:mt-4 relative min-h-[300px] md:min-h-[400px]"
          >
            <Image 
              src={coreValues.image} 
              alt="Pharmacists at work" 
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default CoreValues;

