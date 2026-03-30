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
    <section className="relative h-[90vh]  flex items-center justify-center overflow-hidden">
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
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold font-plus-jakarta mb-6 leading-tight">
          {title}
        </h1>
        <p className="text-lg md:text-xl font-medium opacity-90 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
};

export default BmiHero;
