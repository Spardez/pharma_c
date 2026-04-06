"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";

const MissionVision = () => {
  const { mission, vision } = aboutData;

  return (
    <section className="bg-white py-12 md:py-20 px-4 md:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-8 md:space-y-12">
        
        {/* Mission Row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 items-stretch">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-2 rounded-[24px] overflow-hidden min-h-[250px] md:min-h-[300px] relative"
          >
            <Image 
              src={mission.image} 
              alt="Mission" 
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-3 bg-[#F1F5F9] rounded-[24px] p-8 md:p-10 flex flex-col justify-center"
          >
            <h3 className="font-plus-jakarta font-medium text-[20px] leading-[28px] sm:text-[24px] sm:leading-[32px] md:text-[28px] md:leading-[36px] lg:text-[30px] lg:leading-[38px] tracking-normal mb-4 md:mb-6">
              {mission.title}
            </h3>
            <p className="font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal">
              {mission.description}
            </p>
          </motion.div>
        </div>

        {/* Vision Row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 items-stretch">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-3 bg-[#F1F5F9] rounded-[24px] p-8 md:p-10 flex flex-col justify-center order-2 md:order-1"
          >
            <h3 className="font-plus-jakarta font-medium text-[20px] leading-[28px] sm:text-[24px] sm:leading-[32px] md:text-[28px] md:leading-[36px] lg:text-[30px] lg:leading-[38px] tracking-normal mb-4 md:mb-6">
              {vision.title}
            </h3>
            <p className="font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal">
              {vision.description}
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-2 rounded-[24px] overflow-hidden min-h-[250px] md:min-h-[300px] order-1 md:order-2 relative"
          >
            <Image 
              src={vision.image} 
              alt="Vision" 
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default MissionVision;

