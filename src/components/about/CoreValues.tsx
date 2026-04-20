"use client";
import React, { useState, useEffect } from "react";
import aboutData from "@/data/about.json";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const CoreValues = () => {
  const { coreValues } = aboutData;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % coreValues.images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [coreValues.images.length]);

  return (
    <section id="core-values" className="bg-[#162544] py-16 md:py-24 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        
        {/* Left Side: Title, Intro and Carousel */}
        <div className="flex flex-col gap-8 md:gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col text-left"
          >
            <h2 className="text-white font-plus-jakarta font-medium text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] lg:text-[48px] lg:leading-[56px] tracking-tight mb-6">
              {coreValues.title}
            </h2>
            <p className="text-white/80 font-satoshi font-normal text-[16px] leading-[26px] md:text-[18px] md:leading-[28px] max-w-xl">
              {coreValues.description}
            </p>
          </motion.div>

          {/* Image Carousel */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full rounded-[24px] overflow-hidden  relative aspect-[16/10] md:aspect-[4/3] lg:aspect-[16/10]"
          >
            <AnimatePresence mode="sync">
              <motion.div
                key={currentImageIndex}
                initial={{ x: "100%", zIndex: 2 }}
                animate={{ x: 0, zIndex: 2 }}
                exit={{ x: 0, zIndex: 1 }}
                transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute inset-0"
              >
                <Image 
                  src={coreValues.images[currentImageIndex]} 
                  alt={`Value image ${currentImageIndex + 1}`} 
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right Side: Grid of Values */}
        <div className="lg:pt-12">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={{
              initial: {},
              animate: {
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 md:gap-x-12 gap-y-12 md:gap-y-16"
          >
            {coreValues.items.map((item: any, idx: number) => (
              <motion.div 
                key={idx}
                variants={{
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.6 }}
                className="flex flex-col group"
              >
                <span className="text-[#00A1E4] text-lg md:text-xl font-bold mb-4 group-hover:translate-x-1 transition-transform duration-300 inline-block font-plus-jakarta">
                  {item.id}
                </span>
                <h3 className="text-white font-plus-jakarta font-medium text-[20px] leading-[28px] sm:text-[22px] sm:leading-[30px] md:text-[24px] md:leading-[32px] mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 font-satoshi font-normal text-[16px] leading-[24px] md:text-[17px] md:leading-[26px]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default CoreValues;

