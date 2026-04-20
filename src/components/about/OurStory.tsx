"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";

const OurStory = () => {
  const { story, features, branding } = aboutData;

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center mb-16">
        {/* Top Icon/Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <Image 
            src="/about/abouticon.webp" 
            alt="Medical Symbol" 
            width={48} 
            height={48} 
            className="w-12 h-12"
          />
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-satoshi font-normal text-[24px] leading-[32px] sm:text-[30px] sm:leading-[38px] md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] mb-6 tracking-normal text-center"
        >
          {story.title}
        </motion.h2>

        <div className="space-y-6">
          {story.paragraphs.map((p: string, idx: number) => (
            <motion.p 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
              className="font-satoshi text-[#3C3C3C] font-normal text-[14px] leading-[24px] sm:text-[16px] sm:leading-[24px] md:text-[18px] md:leading-[26px] tracking-normal text-center mx-auto max-w-3xl"
            >
              {p}
            </motion.p>
          ))}
        </div>

        {/* Branding Tagline */}
        {branding && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 flex flex-row items-center justify-center sm:flex-row sm:gap-1"
          >
            <div className="mb-2 sm:mb-0 w-[80px] md:w-[100px]">
              <Image 
                src={branding.image} 
                alt="We Branding" 
                width={100}
                height={100}
                className="object-contain w-full h-auto"
              />
            </div>
            <div className="text-left">
              <p className="font-plus-jakarta font-bold text-[16px] md:text-[22px] text-[#000000] leading-[1.1] md:leading-[1.5]">
                {branding.line1}
              </p>
              <p className="font-plus-jakarta font-bold text-[16px] md:text-[22px] text-[#000000] leading-[1.1] md:leading-[1.5]">
                {branding.line2}
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Features Row */}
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
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4"
      >
        {features.map((item: any, idx: number) => {
          return (
            <motion.div 
              key={idx}
              variants={{
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-start text-left p-8 rounded-[24px] bg-white border border-[#E5E7EB] transition-all duration-300 hover:bg-[#00A1E4] group hover:shadow-xl hover:shadow-[#00A1E4]/20"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8  transition-colors duration-300">
                <Image 
                  src={item.icon} 
                  alt={item.title} 
                  width={32} 
                  height={32} 
                  className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                />
              </div>
              <h3 className="font-plus-jakarta font-semibold text-[18px] leading-[1.3] md:text-[18px] md:leading-[24px] lg:text-[20px] lg:leading-[28px] mb-2 transition-colors duration-300 group-hover:text-white">
  {item.title}
</h3>

<p className="font-satoshi font-normal text-[15px] leading-[1.6] md:text-[14px] md:leading-[22px] lg:text-[16px] lg:leading-[24px] transition-colors duration-300 group-hover:text-white">
  {item.description}
</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default OurStory;

