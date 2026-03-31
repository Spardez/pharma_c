"use client";

import React from "react";
import Image from "next/image";

interface BmiHeroProps {
  title: string;
  description: string;
  backgroundImage: string;
}

const BmiHero = ({ title, description, backgroundImage }: BmiHeroProps) => {
  return (
    <section className="relative h-[65vh] md:h-[90vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Pharmacy Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-primary-navy/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl text-left text-white">
          <h1 className="text-4xl md:text-7xl font-semibold font-plus-jakarta mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-lg md:text-xl font-medium opacity-90 max-w-2xl leading-relaxed font-satoshi">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default BmiHero;
