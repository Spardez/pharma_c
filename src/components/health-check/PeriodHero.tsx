"use client";

import React from "react";
import Image from "next/image";

interface PeriodHeroProps {
  title: string;
  description: string;
  backgroundImage?: string;
}

const PeriodHero = ({ title, description, backgroundImage }: PeriodHeroProps) => {
  return (
    <section className="relative h-[65vh] md:h-[80vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage || "/images/period-hero-bg.jpg"}
          alt={title}
          fill
          priority
          className="object-cover object-top"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1e3d]/80 via-[#0a1e3d]/60 to-[#0a1e3d]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl text-left space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">

          
          <h1 className="font-plus-jakarta font-bold text-[32px] leading-[36px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] tracking-normal text-left text-white mb-6">
            {title}
          </h1>
          
          <p className="font-satoshi text-white font-normal text-[14px] leading-[22px] sm:text-[16px] sm:leading-[24px] md:text-[18px] md:leading-[26px] tracking-normal max-w-2xl">
            {description}
          </p>
        </div>
      </div>

    </section>
  );
};

export default PeriodHero;
