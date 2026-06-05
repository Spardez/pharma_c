"use client";

import React, { useState, useRef } from "react";
import { Search, MapPin, Maximize2 } from "lucide-react";
import BranchCard from "./BranchCard";
import { getDirectionsUrl } from "@/lib/maps";

interface Branch {
  id: string;
  Name: string;
  emirate: string;
  address: string;
  phones: string[];
  timings: string;
  image: string;
  whatsapp: string;
  mapIframe: string;
  mapUrl: string;
}

const BranchMapSection = ({
  branches,
  selectedBranchId,
  onBranchSelect
}: {
  branches: Branch[];
  selectedBranchId: string | null;
  onBranchSelect: (id: string) => void;
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const mapRef = useRef<HTMLDivElement>(null);

  const handleBranchSelect = (id: string) => {
    onBranchSelect(id);
    if (window.innerWidth < 1024 && mapRef.current && id) {
      mapRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const filteredBranches = branches.filter((branch) => {
    const query = searchQuery.toLowerCase();
    return (
      branch.Name.toLowerCase().includes(query) ||
      branch.emirate.toLowerCase().includes(query) ||
      branch.address.toLowerCase().includes(query)
    );
  });

  const selectedBranch = filteredBranches.find((b) => b.id === selectedBranchId);

  const DEFAULT_MAP_URL = "https://www.google.com/maps/d/embed?mid=1FFceejzBMwkHRX0abxqBaRGHc6MTBfg&ehbc=2E312F";

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-plus-jakarta font-semibold text-[32px] leading-[38px] sm:text-[36px] sm:leading-[44px] md:text-[38px] md:leading-[46px] lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-black mb-4">
            UAE's fastest-growing pharmacy chain
          </h2>
          <p className="font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-center text-black">
            10+ outlets in 3 Emirates, bringing healthcare closer
          </p>
        </div>

        {/* Interactive Map Layout */}
        <div className="flex flex-col-reverse lg:flex-row h-auto lg:h-[750px] rounded-[32px] md:rounded-3xl overflow-hidden border border-gray-100 shadow-2xl">
          {/* Left: Scrollable List (1/3) */}
          <div className="w-full lg:w-1/3 flex flex-col bg-[#f8fafc] h-[550px] lg:h-full">
            {/* Search Top */}
            <div className="block p-6 border-b border-gray-200 bg-white">
              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-primary-blue" />
                  <span className="text-[13px] font-semibold text-[#12284C]">Find a location near you</span>
                </div>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter Emirates or address"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl pl-10 pr-4 py-3.5 text-[14px] outline-none focus:ring-2 focus:ring-primary-blue/10 transition-shadow"
                  />
                </div>
              </div>
            </div>

            {/* Scrollable Cards */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-2 bg-[#f8fafc]">
              {filteredBranches.length > 0 ? (
                filteredBranches.map((branch) => (
                  <div key={branch.id} className="scale-[0.98] lg:scale-95 origin-top transition-transform active:scale-[0.93]">
                    <BranchCard
                      branch={branch}
                      isActive={selectedBranchId === branch.id}
                      onClick={() => handleBranchSelect(branch.id)}
                    />
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-6 text-gray-500">
                  <Search className="w-10 h-10 mb-3 opacity-20" />
                  <p className="text-sm font-medium">No branches found matching your search</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Map Area (2/3) */}
          <div ref={mapRef} className="w-full lg:w-2/3 relative h-[350px] sm:h-[450px] lg:h-full bg-gray-100">
            <iframe
              src={selectedBranch ? selectedBranch.mapIframe : DEFAULT_MAP_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={selectedBranch?.Name || "All Pharm C Branches"}
              className="w-full h-full"
            ></iframe>

            <div className="absolute bottom-6 right-6 flex flex-col gap-2">
              <a
                href={selectedBranch 
                  ? getDirectionsUrl(selectedBranch.mapIframe || selectedBranch.mapUrl)
                  : "https://www.google.com/maps/d/u/1/edit?mid=1FFceejzBMwkHRX0abxqBaRGHc6MTBfg&usp"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-3 rounded-xl shadow-lg border border-gray-100 text-[#12284C] hover:bg-gray-50 transition-colors"
                title={selectedBranch ? "Open in Google Maps" : "Show all in Google Maps"}
              >
                <Maximize2 className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </section>
  );
};

export default BranchMapSection;
