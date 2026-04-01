"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";

const AboutHero = () => {
  const { hero } = aboutData;

  return (
    <section className="relative h-[65vh] md:h-[90vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${hero.image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60 md:bg-black/50" />
      </motion.div>
 
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-3xl text-left"
        >
          <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-semibold mb-6 leading-tight font-plus-jakarta">
            {hero.title}
          </h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-white/90 text-sm md:text-xl font-medium leading-relaxed max-w-2xl font-satoshi"
          >
            {hero.description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;

