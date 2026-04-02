"use client";

import React from "react";

interface PeriodHeroProps {
  title: string;
  description: string;
  backgroundImage?: string;
}

const PeriodHero = ({ title, description, backgroundImage }: PeriodHeroProps) => {
  return (
    <section className="relative h-[65vh] md:h-[80vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${backgroundImage || "/images/period-hero-bg.jpg"}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'top',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1e3d]/80 via-[#0a1e3d]/60 to-[#0a1e3d]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl text-left space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">

          
          <h1 className="text-5xl md:text-7xl font-semibold text-white tracking-tight leading-[1.1] font-plus-jakarta">
            {title}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl font-medium leading-relaxed font-satoshi">
            {description}
          </p>
        </div>
      </div>

    </section>
  );
};

export default PeriodHero;
