"use client";

import React from "react";
import servicesData from "@/data/services.json";
import { motion } from "framer-motion";

const ServiceHero = () => {
  const { hero } = servicesData;

  return (
    <section className="relative h-[65vh] md:h-[80vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${hero.backgroundImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60 md:bg-black/40 z-10" />
      </div>

      <div className="relative z-20 container max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl text-left"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold text-white font-plus-jakarta mb-6 leading-tight">
            {hero.title}
          </h1>
          <p className="text-base md:text-xl text-white/90 font-satoshi max-w-2xl leading-relaxed">
            {hero.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceHero;
