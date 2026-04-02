"use client";
import React from "react";
import Image from "next/image";
import { Phone, Clock, Navigation2, Smartphone, ArrowRight } from "lucide-react";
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
      className={`bg-white rounded-2xl overflow-hidden shadow-sm border transition-all duration-300 group p-5 cursor-pointer flex flex-col h-full ${
        isActive ? "border-primary-blue shadow-lg ring-1 ring-primary-blue/20" : "border-gray-100/50"
      }`}
    >
      <div className="relative h-48 md:h-56 w-full rounded-xl overflow-hidden mb-6 flex-shrink-0">
        <Image
          src={branch.image}
          alt={branch.Name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
        {/* Emirate Label */}
        <div className="mb-4">
          <span className="inline-block px-6 py-2 bg-[#489DE2] text-white text-[11px] font-bold uppercase tracking-wider rounded-lg shadow-sm">
            {branch.emirate}
          </span>
        </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        {/* Branch Name & Note */}
        <div className="flex flex-wrap items-baseline gap-2 mb-2">
          <h3 className="text-black font-plus-jakarta font-medium text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal">
            {branch.Name}
          </h3>
        </div>

        {/* Address */}
        <p className="text-black font-satoshi font-normal text-[14px] leading-[20px] sm:text-[15px] sm:leading-[21px] md:text-[16px] md:leading-[22px] tracking-normal mb-6 ">
          {branch.address}
        </p>

        {/* Info Row (Horizontal) */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-8">
          {branch.phones?.map((phone, idx) => (
            <div key={idx} className="flex items-center gap-3 text-text-secondary">
              <Phone className="w-3.5 h-3.5 text-primary-blue" />
              <span className="text-[12px] font-semibold text-black">{phone}</span>
            </div>
          ))}
          <div className="flex items-center gap-2 text-gray-700">
            <Clock className="w-4 h-4 text-[#489DE2]" />
            <span className="text-[11px] font-semibold text-black">{branch.timings || "8 AM - 8 PM"}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-auto">
          {/* Direction Button */}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.Name + " " + branch.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 bg-[#12284C] text-white px-6 py-3 rounded-xl flex items-center justify-between gap-2 shadow-md hover:bg-[#0a1b3a] transition-all group"
          >
            <span className="text-sm font-bold">Direction</span>
            <div className="w-7 h-7 rounded-full bg-[#489DE2] flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-3.5 h-3.5 text-white" strokeWidth={3} />
            </div>
          </a>

          {/* Call Button */}
          <a 
            href={`tel:${branch.phones?.[0]?.replace(/\s+/g, "") || ""}`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 bg-white text-[#489DE2] border-2 border-[#489DE2] py-3.5 rounded-xl flex items-center justify-center text-sm font-bold hover:bg-[#489DE2]/5 transition-all shadow-sm"
          >
            Call
          </a>

          {/* WhatsApp Button */}
          <a 
            href={`https://wa.me/${branch.whatsapp?.replace(/[^0-9]/g, "") || ""}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-14 h-14 bg-white rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.08)] flex items-center justify-center hover:scale-105 transition-all flex-shrink-0"
          >
            <Image 
              src="/branch/whatsapp.svg" 
              alt="WhatsApp" 
              width={26} 
              height={26}
              className="w-7 h-7"
            />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default BranchCard;
