"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";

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
        <h2 className="text-slate-900 text-3xl md:text-5xl font-semibold mb-4 md:mb-6">
          {team.title}
        </h2>
        <p className="text-slate-600 text-base md:text-[17px] leading-relaxed max-w-2xl mx-auto">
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
        <img 
          src={team.image} 
          alt="Our Team" 
          className="w-full h-auto object-cover max-h-[400px] md:max-h-[600px]"
        />
      </motion.div>
    </section>
  );
};

export default TeamSection;

