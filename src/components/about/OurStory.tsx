"use client";
import React from "react";
import {  CheckCircle, HeartHandshake, Lightbulb, PersonStanding, Users } from "lucide-react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";

const iconMap = {
  "check-circle": CheckCircle,
  "hand": HeartHandshake,
  "lightbulb": Lightbulb,
  "users": Users,
};

const OurStory = () => {
  const { story, features } = aboutData;

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center mb-20">
        {/* Top Icon */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <PersonStanding className="w-12 h-12 text-[#00A1E4]"/>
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
              className="font-satoshi text-[#3C3C3C] font-normal text-[14px] leading-[22px] sm:text-[16px] sm:leading-[24px] md:text-[18px] md:leading-[26px] tracking-normal text-center mx-auto max-w-3xl"
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>

      {/* Divider */}
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="max-w-6xl mx-auto border-t border-slate-100 my-16 origin-left" 
      />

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
        className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        {features.map((item: any, idx: number) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] || CheckCircle;
          return (
            <motion.div 
              key={idx}
              variants={{
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#00A1E4] group-hover:text-white">
                <Icon size={32} className="text-[#00A1E4] group-hover:text-white transition-colors" />
              </div>
              <p className="font-plus-jakarta font-medium text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal">
                {item.title}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default OurStory;

