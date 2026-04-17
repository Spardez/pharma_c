"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const FounderBio = () => {
  const { biography } = aboutData;

  // Helper function to render text with bold markers
  const renderBioText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-black font-plus-jakarta font-medium text-[32px] md:text-[40px] leading-tight tracking-tight mb-4 md:mb-6"
        >
          {biography.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-600 font-satoshi font-normal text-[16px] md:text-[18px] leading-relaxed max-w-3xl mx-auto"
        >
          {biography.description}
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto bg-[#F8FAFC] rounded-[32px] p-6 md:p-12 overflow-hidden shadow-sm border border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Founder Image and Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-4 relative group"
          >
            <div className="rounded-[24px] overflow-hidden aspect-[4/5] shadow-2xl relative w-full">
              <Image 
                src={biography.image} 
                alt={biography.name} 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
            </div>
            
            {/* Identity Card Overlay */}
            <div className="mt-3 bg-[#00A1E4] rounded-2xl p-6 text-white shadow-2xl overflow-hidden">
               
                
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div>
                      <h3 className="font-plus-jakarta font-bold text-xl md:text-2xl leading-none mb-1">
                        {biography.name}
                      </h3>
                      <p className="font-satoshi font-light text-white/90 text-sm md:text-base">
                        {biography.role}
                      </p>
                    </div>
                  </div>
                  
                  {biography.linkedinUrl && (
                    <Link 
                      href={biography.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white p-2 rounded-lg text-[#0077b5] hover:bg-slate-100 transition-colors duration-300 shadow-lg flex items-center justify-center"
                    >
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24" 
                        fill="currentColor" 
                        className="w-5 h-5"
                      >
                        <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                      </svg>
                    </Link>
                  )}
                </div>
            </div>
          </motion.div>

          {/* Bio Text */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-8 flex flex-col pt-8 lg:pt-0"
          >
            <div className="md:space-y-4">
              {biography.bio.map((para: string, idx: number) => (
                <p 
                  key={idx} 
                  className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[17px] sm:leading-[26px] md:text-[18px] md:leading-[28px] tracking-normal"
                >
                  {renderBioText(para)}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderBio;


