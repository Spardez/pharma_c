import React from "react";
import aboutData from "@/data/about.json";

const FounderBio = () => {
  const { biography } = aboutData;

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <h2 className="text-slate-900 text-3xl md:text-5xl font-semibold mb-4 md:mb-6">
          {biography.title}
        </h2>
        <p className="text-slate-600 text-base md:text-xl leading-relaxed max-w-2xl mx-auto">
          {biography.description}
        </p>
      </div>

      <div className="max-w-6xl mx-auto bg-[#F8FAFC] rounded-[32px] p-6 md:p-12 overflow-hidden shadow-sm border border-slate-50 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Founder Image */}
          <div className="rounded-[24px] overflow-hidden aspect-[4/5] max-w-[400px] mx-auto md:max-w-none">
            <img 
              src={biography.image} 
              alt={biography.name} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bio Text */}
          <div className="flex flex-col">
            <h3 className="text-slate-900 text-2xl md:text-3xl font-bold mb-2">
              {biography.name}
            </h3>
            <p className="text-[#00A1E4] text-base md:text-lg font-semibold mb-6 md:mb-8">
              {biography.role}
            </p>
            <div className="space-y-4 md:space-y-6">
              {biography.bio.map((para: string, idx: number) => (
                <p key={idx} className="text-slate-600 text-sm md:text-[17px] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderBio;
