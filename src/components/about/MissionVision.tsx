"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";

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
            className="md:col-span-2 rounded-[24px] overflow-hidden min-h-[250px] md:min-h-[300px]"
          >
            <img 
              src={mission.image} 
              alt="Mission" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-3 bg-[#F1F5F9] rounded-[24px] p-8 md:p-16 flex flex-col justify-center"
          >
            <h3 className="text-slate-900 text-2xl md:text-3xl font-bold mb-4 md:mb-6">
              {mission.title}
            </h3>
            <p className="text-slate-600 text-base md:text-xl leading-relaxed">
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
            className="md:col-span-3 bg-[#F1F5F9] rounded-[24px] p-8 md:p-16 flex flex-col justify-center order-2 md:order-1"
          >
            <h3 className="text-slate-900 text-2xl md:text-3xl font-bold mb-4 md:mb-6">
              {vision.title}
            </h3>
            <p className="text-slate-600 text-base md:text-xl leading-relaxed">
              {vision.description}
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-2 rounded-[24px] overflow-hidden min-h-[250px] md:min-h-[300px] order-1 md:order-2"
          >
            <img 
              src={vision.image} 
              alt="Vision" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default MissionVision;

