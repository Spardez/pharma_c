"use client";

import Image from "next/image";
import { Droplet } from "lucide-react";

interface PeriodHeroProps {
  title: string;
  description: string;
  backgroundImage?: string;
}

const PeriodHero = ({ title, description, backgroundImage }: PeriodHeroProps) => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage || "/images/period-hero-bg.jpg"} 
          alt="Period Tracker"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1e3d]/80 via-[#0a1e3d]/60 to-[#0a1e3d]/80" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-blue/20 backdrop-blur-md border border-primary-blue/30 rounded-full text-primary-blue mb-4">
            <Droplet className="w-4 h-4 fill-current" />
            <span className="text-xs font-bold tracking-wider uppercase">Health Check Tools</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] font-heading">
            {title}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-medium leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
};

export default PeriodHero;
