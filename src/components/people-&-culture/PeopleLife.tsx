import React from "react";
import peopleData from "@/data/people&culture.json";

export const PeopleLife = () => {
  const { life } = peopleData;
  return (
    <section className="relative mx-auto my-10 md:my-16 w-full max-w-7xl px-4 md:px-6">
      <div className="relative aspect-[3/4] w-full md:aspect-auto h-[500px] md:h-[650px] rounded-2xl overflow-hidden">
        <img
          src={life.backgroundImage}
          alt="Life at Pharm C"
          className="w-full h-full object-cover block"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.4)_50%,rgba(0,0,0,0)_90%)] md:bg-[linear-gradient(0deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0)_85%)]"></div>

        {/* Text Content */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-8 sm:pb-12 px-6 md:px-10 text-center text-white">
          <span className="mb-2 md:mb-4 inline-block font-font-plus-jakarta text-sm md:text-[20px] font-semibold uppercase leading-tight md:leading-[28px] tracking-[2px] opacity-90">
            {life.badge}
          </span>

          <h2 className="mb-3 md:mb-5 max-w-2xl font-font-plus-jakarta text-2xl sm:text-3xl md:text-[40px] font-medium leading-tight md:leading-[48px] text-white">
            {life.title}
          </h2>

          <p className="max-w-4xl font-satoshi text-sm sm:text-lg md:text-[20px] font-normal leading-relaxed md:leading-[28px] text-white/90">
            {life.description}
          </p>
        </div>
      </div>
    </section>
  );
};
