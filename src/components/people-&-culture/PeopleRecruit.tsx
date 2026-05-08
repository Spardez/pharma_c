import React from "react";
import peopleData from "@/data/people&culture.json";
import { Upload, ArrowRight } from "lucide-react";
import "../../app/globals.css";
export const PeopleRecruit = () => {
  const { recruit } = peopleData;

  return (
    <>
      <section className="mx-auto my-20 w-[95%] max-w-[1312px] overflow-hidden rounded-[10px]">
        <div className="flex flex-col md:flex-row min-h-[500px]">
          {/* Left Side: Image Container */}
          <div className="w-full md:w-[45%] lg:w-[40%]">
            <img
              src={recruit.backgroundImage}
              alt="recruiter"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Side: Content Area */}
          <div className="flex w-full flex-col justify-center bg-[#0F2343] p-8 text-white md:w-[55%] lg:w-[60%] lg:p-16">
            <h2 className="mb-6 font-['Plus_Jakarta_Sans'] text-2xl font-medium leading-tight md:text-[32px] lg:max-w-[450px]">
              {recruit.title}
            </h2>

            <p className="mb-8 font-['Satoshi'] text-[18px] font-normal leading-[28px] tracking-normal text-white lg:max-w-[550px]">
              {recruit.description}
            </p>

            <p className="mb-8 font-['Satoshi'] text-md md:text-base">
              Interested in joining our team? Send your resume to{" "}
              <a
                href="mailto:careers@pharmc.ae"
                className="font-semibold underline decoration-blue-400"
              >
                careers@pharmc.ae
              </a>
            </p>

            {/* Form Area */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Custom File Upload Style */}
              <div className="relative w-full flex flex-1 items-center justify-between rounded-lg bg-white/90 px-4 py-3 border border-white/20">
                <span className="text-sm text-black/40">
                  Upload your Resume
                </span>
                <Upload size={18} className="text-blue-400" />
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              {/* Submit Button */}
              <button className="flex w-fit items-center justify-between gap-4 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#0F2343] transition-colors hover:bg-blue-50">
                Submit
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#00A1E4]">
                  <ArrowRight size={12} className="text-white" />
                </div>
              </button>
            </div>
          </div>
        </div>
        <div className="w-[95%] text-center pt-1 pb-5">
          <h3 className="max-w-[95%] text-[22px] md:text-[28px] font-bold leading-[32px] md:leading-[36px] font-['Satoshi'] text-[#000000]">
            {recruit.para}
          </h3>
        </div>
      </section>
    </>
  );
};
