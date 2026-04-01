"use client";
import React from "react";
import Image from "next/image";
import { Phone, Clock, Navigation2 } from "lucide-react";
import { motion } from "framer-motion";

interface Branch {
  id: string;
  Name: string;
  emirate: string;
  address: string;
  phones: string[];
  timings: string;
  mapIframe: string;
  mapUrl:string;
  image: string;
  whatsapp: string;
}

const BranchCard = ({ branch, onClick, isActive }: { branch: Branch; onClick?: () => void; isActive?: boolean }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      onClick={onClick}
      className={`bg-white rounded-2xl overflow-hidden shadow-sm border transition-all duration-300 group p-4 cursor-pointer flex flex-col h-full ${
        isActive ? "border-primary-blue shadow-lg ring-1 ring-primary-blue/20" : "border-gray-100/50"
      }`}
    >
      {/* Branch Image */}
      <div className="relative h-48 md:h-56 w-full rounded-xl overflow-hidden mb-6 flex-shrink-0">
        <Image
          src={branch.image}
          alt={branch.Name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="px-1 pb-4 flex flex-col flex-1">
        {/* Emirate Label */}
        <div>
          <span className="inline-block px-3 py-1 bg-primary-blue/10 text-primary-blue text-[10px] font-black uppercase tracking-wider rounded-md mb-4">
            {branch.emirate}
          </span>
        </div>

        {/* Branch Name */}
        <h3 className="text-xl font-black text-[#12284C] mb-2 leading-tight">
          {branch.Name}
        </h3>

        {/* Address */}
        <p className="text-text-secondary text-[13px] font-semibold mb-6">
          {branch.address}
        </p>

        {/* Details Grid */}
        <div className="space-y-4 mb-8">
          {branch.phones?.map((phone, idx) => (
            <div key={idx} className="flex items-center gap-3 text-text-secondary">
              <Phone className="w-3.5 h-3.5 text-primary-blue" />
              <span className="text-[12px] font-bold">{phone}</span>
            </div>
          ))}
          <div className="flex items-center gap-3 text-text-secondary">
            <Clock className="w-3.5 h-3.5 text-primary-blue" />
            <span className="text-[12px] font-bold">{branch.timings || "N/A"}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 mt-auto">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.Name + " " + branch.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 bg-[#12284C] text-white py-3 rounded-lg flex items-center justify-center gap-2 text-[13px] font-black hover:bg-[#0a1b3a] transition-colors"
          >
            Direction
            <Navigation2 className="w-3.5 h-3.5 fill-white rotate-90" />
          </a>
          <a 
            href={`tel:${branch.phones?.[0]?.replace(/\s+/g, "") || ""}`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 bg-white text-primary-blue border border-primary-blue py-3 rounded-lg flex items-center justify-center text-[13px] font-black hover:bg-primary-blue/5 transition-colors"
          >
            Call
          </a>
          <a 
            href={`https://wa.me/${branch.whatsapp?.replace(/[^0-9]/g, "") || ""}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-12 h-12 bg-white text-[#25D366] border border-[#25D366] rounded-lg flex items-center justify-center hover:bg-[#25D366]/5 transition-colors flex-shrink-0"
          >
            <Image 
              src="/branch/whatsapp.svg" 
              alt="WhatsApp" 
              width={24} 
              height={24}
              className="w-6 h-6"
            />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default BranchCard;
