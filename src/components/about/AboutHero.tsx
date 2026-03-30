import React from "react";
import aboutData from "@/data/about.json";

const AboutHero = () => {
  const { hero } = aboutData;

  return (
    <section className="relative min-h-[60vh] md:h-[90vh] flex items-center justify-center overflow-hidden py-20 md:py-0">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 scale-105"
        style={{
          backgroundImage: `url('${hero.image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60 md:bg-black/50" />
      </div>
 
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold mb-6 leading-tight">
          {hero.title}
        </h1>
        <p className="text-white/90 text-sm md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
          {hero.description}
        </p>
      </div>
    </section>
  );
};

export default AboutHero;
