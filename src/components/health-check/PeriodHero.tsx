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
        {/* Layer 1: Dark base — #00000036 */}
  <div className="absolute inset-0" style={{ background: "#00000036" }} />
  {/* Layer 2: Brand blue tint — #01A0E326 */}
  <div className="absolute inset-0" style={{ background: "#01A0E326" }} />
  {/* Layer 3: Directional gradient */}
  <div
    className="absolute inset-0"
    style={{
      background:
        "linear-gradient(61.04deg, rgba(0, 0, 0, 0.24) 9.48%, rgba(102, 102, 102, 0.24) 41.56%)",
    }}
  />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl text-left space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">

          
          <h1 className="font-plus-jakarta font-bold text-[32px] leading-[36px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] tracking-normal text-left text-white mb-6">
            {title}
          </h1>
          
          <p className="font-satoshi text-white font-normal text-[16px] leading-[22px] sm:text-[16px] sm:leading-[24px] md:text-[20px] md:leading-[26px] tracking-normal max-w-3xl">
            {description}
          </p>
        </div>
      </div>

    </section>
  );
};

export default PeriodHero;
