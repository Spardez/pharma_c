import React from "react";
import peopleData from "@/data/people&culture.json";
import { Upload, ArrowRight } from "lucide-react";
import "../../app/globals.css";
export const PeopleRecruit = () => {
  const { recruit } = peopleData;

  return (
    <>
    <section className="mx-auto my-16 md:my-24 w-full max-w-7xl px-4 md:px-6">
      <div className="overflow-hidden rounded-2xl">
        <div className="flex flex-col lg:flex-row min-h-[500px]">
          {/* Left Side: Image Container */}
          <div className="w-full lg:w-[45%] h-[300px] sm:h-[400px] lg:h-auto">
            <img
              src={recruit.backgroundImage}
              alt="recruiter"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Side: Content Area */}
          <div className="flex w-full flex-col justify-center bg-[#0F2343] p-8 md:p-12 lg:p-16 text-white lg:w-[55%]">
            <h2 className="mb-4 md:mb-6 font-font-plus-jakarta text-2xl sm:text-3xl md:text-[40px] font-medium leading-tight md:leading-[48px] lg:max-w-md">
              {recruit.title}
            </h2>

            <p className="mb-6 md:mb-8 font-satoshi text-base sm:text-lg md:text-[18px] font-normal leading-relaxed md:leading-[28px] tracking-normal text-white/90 lg:max-w-xl">
              {recruit.description}
            </p>

            <p className="mb-8 font-satoshi text-sm md:text-[18px] text-white/80">
              Interested in joining our team? Send your resume to{" "}
              <a
                href="mailto:careers@pharmc.ae"
                className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-all hover:text-blue-300"
              >
                careers@pharmc.ae
              </a>
            </p>

            {/* Form Area */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Custom File Upload Style */}
              <div className="relative w-full flex flex-1 items-center justify-between rounded-lg bg-white/10 px-4 py-3 border border-white/20 transition-all hover:bg-white/15">
                <span className="text-sm text-white/60">
                  Upload your Resume
                </span>
                <Upload size={18} className="text-blue-400" />
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              {/* Submit Button */}
              <button className="flex w-fit self-center sm:self-auto sm:w-fit items-center justify-center sm:justify-between gap-4 rounded-lg bg-white px-8 py-3 text-sm font-bold text-[#0F2343] transition-all hover:bg-blue-50 active:scale-95">
                Submit
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#00A1E4]">
                  <ArrowRight size={12} className="text-white" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center pt-10 md:pt-14 max-w-6xl mx-auto">
        <h3 className="text-[20px] leading-[28px] sm:text-[24px] sm:leading-[32px] md:text-[28px] md:leading-[36px] font-bold font-satoshi text-black/90">
          {recruit.para}
        </h3>
      </div>
    </section>
    </>
  );
};
