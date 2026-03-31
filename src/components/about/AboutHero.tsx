import React from "react";
import aboutData from "@/data/about.json";

const AboutHero = () => {
  const { hero } = aboutData;

  return (
    <section className="relative h-[65vh] md:h-[90vh] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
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
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl text-left">
          <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-semibold mb-6 leading-tight font-plus-jakarta">
            {hero.title}
          </h1>
          <p className="text-white/90 text-sm md:text-xl font-medium leading-relaxed max-w-2xl font-satoshi">
            {hero.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
