import React from "react";
import peopleData from "@/data/people&culture.json";

export const WhoWeAre = () => {
  return (
    <section className="bg-[#F7F6F6] purpose">
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
        <div className="flex flex-col lg:flex-row justify-between gap-6 md:gap-10 mb-10 md:mb-14">
          {/* Left Column: Badge and Title */}
          <div className="w-full lg:w-[50%]">
            <span className="block mb-4 md:mb-6 uppercase text-[#00A1E4] text-[16px] md:text-[20px] font-semibold leading-tight md:leading-[28px] font-font-plus-jakarta tracking-normal">
              {peopleData.purpose.badge}
            </span>
            <h2 className="text-black text-[28px] leading-[34px] sm:text-[32px] sm:leading-[40px] md:text-[40px] md:leading-[48px] font-medium font-font-plus-jakarta tracking-normal">
              {peopleData.purpose.title}
            </h2>
          </div>

          {/* Right Column: Description */}
          <div className="w-full lg:w-[50%] flex items-end">
            <p className="!text-black text-[#475467] text-[16px] leading-[24px] md:text-[20px] md:leading-[28px] font-normal font-satoshi tracking-normal">
              {peopleData.purpose.description}
            </p>
          </div>
        </div>

        <div className="mx-auto overflow-hidden w-full max-w-7xl h-auto max-h-[750px] rounded-2xl opacity-100">
          <img
            src={peopleData.purpose.backgroundImage}
            alt="Purpose"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};
