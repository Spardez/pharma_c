"use client";

import React, { useState } from "react";
import { Search, MapPin, Maximize2 } from "lucide-react";
import BranchCard from "./BranchCard";

interface Branch {
  id: string;
  name: string;
  emirate: string;
  address: string;
  phones: string[];
  timing: string;
  image: string;
  whatsapp: string;
  mapIframe: string;
}

const BranchMapSection = ({ branches }: { branches: Branch[] }) => {
  const [selectedBranchId, setSelectedBranchId] = useState(branches[0]?.id);

  const selectedBranch = branches.find((b) => b.id === selectedBranchId) || branches[0];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#12284C] mb-4">
            UAE's fastest-growing pharmacy chain
          </h2>
          <p className="text-text-secondary font-medium">
            60+ outlets in 6 Emirates, bringing healthcare closer
          </p>
        </div>

        {/* Interactive Map Layout */}
        <div className="flex flex-col lg:flex-row h-auto lg:h-[750px] rounded-3xl overflow-hidden border border-gray-100 shadow-2xl">
          {/* Left: Scrollable List (1/3) */}
          <div className="w-full lg:w-1/3 flex flex-col bg-[#f8fafc] h-[500px] lg:h-full">
            {/* Search Top */}
            <div className="p-6 border-b border-gray-200 bg-white">
              <div className="relative">
                 <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-primary-blue" />
                    <span className="text-[13px] font-semibold text-[#12284C]">Find a location near you</span>
                 </div>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter zip code or address"
                    className="w-full bg-[#f8fafc] border border-gray-100 rounded-xl pl-10 pr-4 py-3.5 text-[14px] outline-none focus:ring-2 focus:ring-primary-blue/10 transition-shadow"
                  />
                </div>
              </div>
            </div>

            {/* Scrollable Cards */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-2 bg-[#f8fafc]">
              {branches.map((branch) => (
                <div key={branch.id} className="scale-95 origin-top transition-transform active:scale-[0.93]">
                    <BranchCard 
                      branch={branch} 
                      isActive={selectedBranchId === branch.id}
                      onClick={() => setSelectedBranchId(branch.id)}
                    />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Map Area (2/3) */}
          <div className="w-full lg:w-2/3 relative h-[400px] lg:h-full bg-gray-100">
            {selectedBranch && (
              <iframe
                src={selectedBranch.mapIframe}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={selectedBranch.name}
                className="w-full h-full"
              ></iframe>
            )}
            
            {/* Overlay button to open full map */}
            <div className="absolute bottom-6 right-6 flex flex-col gap-2">
               <a 
                 href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedBranch.name + " " + selectedBranch.address)}`}
                 target="_blank"
                 className="bg-white p-3 rounded-xl shadow-lg border border-gray-100 text-[#12284C] hover:bg-gray-50 transition-colors"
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
