import React from "react";
import Image from "next/image";
import data from "@/data/home.json";

const BranchLocations = () => {
  const { branchLocations } = data;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:p-6 lg:p-8 bg-[#FBFAFA] rounded-3xl">
        <div className="flex flex-col lg:flex-row items-center gap-16 ">
          {/* Text Content */}
          <div className="lg:w-1/2 space-y-8 order-2 lg:order-1">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-navy leading-tight">
              {branchLocations.title}
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              {branchLocations.subtext}
            </p>
            <div className="pt-4">
              <button className="px-8 py-4 bg-primary-navy text-white rounded-xl font-bold hover:bg-primary-blue transition-all shadow-lg shadow-primary-navy/10 group">
                {branchLocations.cta}
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>

          {/* Image Container */}
          <div className="lg:w-1/2 order-1 lg:order-2 relative h-[350px] lg:h-[450px] w-full">
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-gray-100 shadow-xl">
              <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                <span className="text-primary-navy/20 font-bold uppercase tracking-widest">Branch Office Image</span>

                <Image
                  src={branchLocations.image}
                  alt="Branch Locations"
                  fill
                  className="object-cover"
                />

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BranchLocations;
