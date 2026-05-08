import React from "react";
import peopleData from "@/data/people&culture.json";

export const HowWeWork = () => {
  return (
    <section className="relative mx-auto my-10 md:my-16 w-full max-w-7xl px-4 md:px-6">
      <div className="relative aspect-[4/5] w-full md:aspect-auto h-[500px] md:h-[750px] rounded-2xl overflow-hidden">
        <img
          src={peopleData.culture.backgroundImage}
          alt="Culture"
          className="w-full h-full object-cover object-top block"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0)_80%)] md:bg-[linear-gradient(0deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0)_70%)]"></div>
        <div className="absolute bottom-8 left-6 right-6 md:bottom-12 md:left-12 z-10 md:w-[55%] text-white">
        <span className="mb-2 md:mb-3 inline-block font-font-plus-jakarta text-sm md:text-[20px] font-semibold uppercase leading-tight md:leading-[28px] tracking-[2px] opacity-90">
          {peopleData.culture.badge}
        </span>

        <h2 className="mb-3 md:mb-4 max-w-lg font-font-plus-jakarta text-2xl sm:text-3xl md:text-[40px] font-medium leading-tight md:leading-[48px] text-white">
          {peopleData.culture.title}
        </h2>

        <p className="max-w-2xl font-satoshi text-base sm:text-lg md:text-[20px] font-normal leading-relaxed md:leading-[28px] text-white/90">
          {peopleData.culture.description}
        </p>
        </div>
      </div>
    </section>
  );
};
