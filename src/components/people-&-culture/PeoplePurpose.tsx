import React from "react";
import peopleData from "@/data/people&culture.json";

export const PeoplePurpose = () => {
  return (
    <>
      <section className="bg-[#F7F6F6] purpose">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-[1310px] mx-auto flex flex-col md:flex-row justify-between items-start gap-10 mb-8">
            {/* Left Column: Badge and Title */}
            <div className="w-full md:w-[48%]">
              <span className="block mb-6 uppercase text-[#00A1E4] text-[20px] font-semibold leading-[28px] font-['Plus_Jakarta_Sans'] tracking-normal">
                {peopleData.purpose.badge}
              </span>
              <h2 className="text-[#000000] text-[40px] font-medium leading-[48px] font-['Plus_Jakarta_Sans'] tracking-normal">
                {peopleData.purpose.title}
              </h2>
            </div>

            {/* Right Column: Description */}
            <div className="w-full md:w-[42%] md:pt-[12px]">
              <p className="!text-[#000000] text-[#475467] text-[20px] font-normal leading-[28px] font-['Satoshi'] tracking-normal">
                {peopleData.purpose.description}
              </p>
            </div>
          </div>

          <div className="mx-auto overflow-hidden w-full max-w-[1310px] h-auto max-h-[738px] rounded-[10px] opacity-100">
            <img
              src={peopleData.purpose.backgroundImage}
              alt="Purpose"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="culture relative mx-auto my-16 w-[95%] max-w-[1312px] overflow-hidden rounded-[10px]">
        <div className="relative aspect-[16/10] w-full md:aspect-auto md:h-[773px]">
          <img
            src={peopleData.culture.backgroundImage}
            alt="Culture"
            className="w-full object-cover block"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#E7E7E7,#E7E7E7),linear-gradient(11.74deg,rgba(0,0,0,0.7)_8.63%,rgba(102,102,102,0)_34.27%)] mix-blend-multiply"></div>
        </div>

        {/* Text Content */}
        <div className="absolute bottom-6 left-6 z-10 w-[90%] text-white sm:bottom-10 sm:left-10 md:w-[55%]">
          <span className="mb-3 inline-block font-['Plus_Jakarta_Sans'] text-base font-semibold uppercase leading-7 tracking-[2px] opacity-90 sm:mb-4 sm:text-[20px] sm:leading-[28px]">
            {peopleData.culture.badge}
          </span>

          <h2 className="mb-4 max-w-[500px] font-['Plus_Jakarta_Sans'] text-2xl font-medium leading-tight text-white sm:mb-5 sm:text-[30px] sm:leading-[38px]">
            {peopleData.culture.title}
          </h2>

          <p className="max-w-[700px] font-['Satoshi'] text-sm font-normal leading-relaxed text-white/90 sm:text-[18px] sm:leading-[26px]">
            {peopleData.culture.description}
          </p>
        </div>
      </section>
    </>
  );
};
