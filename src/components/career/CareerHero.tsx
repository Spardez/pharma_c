"use client";

import React from "react";
import careerData from "@/data/career.json";

const CareerHero = () => {
  const { hero } = careerData;

  return (
    <section className="relative min-h-[60vh] md:h-[90vh] flex items-center overflow-hidden py-20 md:py-0">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${hero.backgroundImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60 md:bg-black/50 z-10" />
      </div>
 
      <div className="relative z-20 container max-w-7xl mx-auto px-4 md:px-6">
        <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white font-plus-jakarta mb-6 leading-tight">
            {hero.title}
          </h1>
          <p className="text-base md:text-xl text-white/90 font-satoshi max-w-2xl leading-relaxed mx-auto md:mx-0">
            {hero.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default CareerHero;
