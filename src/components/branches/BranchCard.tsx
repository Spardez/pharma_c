import React from "react";
import Image from "next/image";
import { Phone, Clock, Navigation2, MessageSquare } from "lucide-react";

interface Branch {
  id: string;
  name: string;
  emirate: string;
  address: string;
  phones: string[];
  timing: string;
  image: string;
  whatsapp: string;
}

const BranchCard = ({ branch, onClick, isActive }: { branch: Branch; onClick?: () => void; isActive?: boolean }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-2xl overflow-hidden shadow-sm border transition-all group p-4 cursor-pointer ${
        isActive ? "border-primary-blue shadow-lg ring-1 ring-primary-blue/20" : "border-gray-100/50 hover:shadow-xl"
      }`}
    >
      {/* Branch Image */}
      <div className="relative h-48 md:h-56 w-full rounded-xl overflow-hidden mb-6">
        <Image
          src={branch.image}
          alt={branch.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="px-1 pb-4">
        {/* Emirate Label */}
        <span className="inline-block px-3 py-1 bg-primary-blue/10 text-primary-blue text-[10px] font-black uppercase tracking-wider rounded-md mb-4">
          {branch.emirate}
        </span>

        {/* Branch Name */}
        <h3 className="text-xl font-black text-[#12284C] mb-2 leading-tight">
          {branch.name}
        </h3>

        {/* Address */}
        <p className="text-text-secondary text-[13px] font-semibold mb-6">
          {branch.address}
        </p>

        {/* Details Grid */}
        <div className="space-y-4 mb-8">
          {branch.phones.map((phone, idx) => (
            <div key={idx} className="flex items-center gap-3 text-text-secondary">
              <Phone className="w-3.5 h-3.5 text-primary-blue" />
              <span className="text-[12px] font-bold">{phone}</span>
            </div>
          ))}
          <div className="flex items-center gap-3 text-text-secondary">
            <Clock className="w-3.5 h-3.5 text-primary-blue" />
            <span className="text-[12px] font-bold">{branch.timing}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button className="flex-1 bg-[#12284C] text-white py-3 rounded-lg flex items-center justify-center gap-2 text-[13px] font-black hover:bg-[#0a1b3a] transition-colors">
            Direction
            <Navigation2 className="w-3.5 h-3.5 fill-white rotate-90" />
          </button>
          <button className="flex-1 bg-white text-primary-blue border border-primary-blue py-3 rounded-lg flex items-center justify-center text-[13px] font-black hover:bg-primary-blue/5 transition-colors">
            Call
          </button>
          <button className="w-12 h-12 bg-white text-primary-blue border border-primary-blue rounded-lg flex items-center justify-center hover:bg-primary-blue/5 transition-colors flex-shrink-0">
            <MessageSquare className="w-5 h-5 fill-primary-blue/10" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BranchCard;
