"use client";
import React from "react";
import { Check, ChevronRight, UserRound } from "lucide-react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";

const WhyChoosePharmC = () => {
  const { whyChoose } = aboutData;

  return (
    <section id="why-choose-us" className="bg-[#162544] py-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col"
        >
          <h2 className="text-white font-plus-jakarta font-medium text-[32px] leading-[40px] sm:text-[36px] sm:leading-[44px] md:text-[38px] md:leading-[46px] lg:text-[40px] lg:leading-[48px] tracking-normal mb-8">
            {whyChoose.title}
          </h2>
          <p className="text-white font-satoshi font-normal text-[18px] leading-[26px] sm:text-[18px] sm:leading-[26px] md:text-[18px] md:leading-[24px] tracking-normal mb-10 max-w-xl">
            {whyChoose.description}
          </p>

          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={{
              initial: {},
              animate: {
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8"
          >
            {whyChoose.points.map((point: string, idx: number) => (
              <motion.div 
                key={idx}
                variants={{
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 }
                }}
                className="flex items-center gap-3"
              >
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                  <Check size={14} className="text-white" />
                </div>
                <span className="text-white/90 text-[15px] font-medium">
                  {point}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Content: Image Composite */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative min-h-[300px] md:min-h-[400px]">
              <Image 
                src={whyChoose.images[0]} 
                alt="Pharmacy" 
                fill
                className="object-cover" 
              />
            </div>
            <div className="col-span-1 aspect-[2/5] rounded-2xl overflow-hidden shadow-2xl relative min-h-[300px] md:min-h-[400px]">
              <Image 
                src={whyChoose.images[1]} 
                alt="Pill detail" 
                fill
                className="object-cover" 
              />
            </div>
          </div>

          {/* Expert Callout Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -bottom-6 right-0 left-0 md:left-auto md:right-0 bg-[#0F172A]/90 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl md:min-w-[400px]"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col">
                <p className="text-white text-sm leading-snug font-medium mb-4">
                  Trusted experts, here when you need them most.
                </p>
                <div className="flex -space-x-3 justify-end">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#162544] overflow-hidden hover:scale-110 transition-transform duration-300">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Expert" />
                    </div>
                  ))}
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 rounded-full bg-[#00A1E4] border-2 border-[#162544] flex items-center justify-center text-white cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChoosePharmC;
