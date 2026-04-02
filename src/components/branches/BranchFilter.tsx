import React from "react";
import { Search, Phone, Clock, Navigation2, MessageSquare, ArrowRight } from "lucide-react";

interface BranchFilterProps {
  onSearch: (query: string) => void;
  onFilter: (emirate: string) => void;
  selectedEmirate: string;
}

const BranchFilter = ({ onSearch, onFilter, selectedEmirate }: BranchFilterProps) => {
  const emirates = ["All", "Sharjah", "Dubai", "Ajman", "Abu Dhabi"];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title/Subtext */}
        <div className="text-center mb-10">
          <h2 className="text-black font-plus-jakarta font-semibold text-[32px] leading-[38px] sm:text-[36px] sm:leading-[44px] md:text-[38px] md:leading-[46px] lg:text-[40px] lg:leading-[48px] tracking-normal text-center mb-4">
            Find Your Nearest Pharmacy
          </h2>
          <p className="font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-center text-black">
            60+ outlets in 6 Emirates, bringing healthcare closer
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
          <div className="relative w-full max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by area, city or pharmacy name..."
              className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl pl-12 pr-4 py-4 text-[15px] focus:ring-2 focus:ring-primary-blue/20 outline-none transition-shadow"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
          <button className="bg-[#12284C] text-white px-8 py-4 rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-[#0a1b3a] transition-colors w-full md:w-auto">
            Search
            <div className="w-7 h-7 rounded-full bg-[#489DE2] flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-3.5 h-3.5 text-white" strokeWidth={3} />
            </div>
          </button>
        </div>

        {/* Emirate Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {emirates.map((emirate) => (
            <button
              key={emirate}
              onClick={() => onFilter(emirate)}
              className={`px-8 py-2.5 rounded-lg text-[14px] font-bold transition-all ${
                selectedEmirate === emirate
                  ? "bg-primary-blue text-white shadow-lg shadow-primary-blue/20"
                  : "bg-[#f8fafc] text-text-secondary hover:bg-gray-100"
              }`}
            >
              {emirate}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BranchFilter;
