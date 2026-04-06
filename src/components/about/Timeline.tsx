"use client";
import React, { useState } from "react";
import aboutData from "@/data/about.json";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

const Timeline = () => {
  const { timeline } = aboutData;
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleMouseEnter = (idx: number) => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setHoveredIndex(idx);
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setHoveredIndex(null);
    }
  };

  const toggleItem = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        
        {/* Left Side: Sticky Title and Description */}
        <div className="lg:sticky lg:top-32 h-fit text-center lg:text-left">
          <h2 className="text-black font-plus-jakarta font-medium text-[28px] leading-[28px] sm:text-[32px] sm:leading-[28px] md:text-[36px] md:leading-[28px] lg:text-[40px] lg:leading-[28px] tracking-normal mb-6 md:mb-8">
            {timeline.title}
          </h2>
          <p className="text-black font-satoshi font-normal text-[16px] leading-[26px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal max-w-md mx-auto lg:mx-0">
            {timeline.description}
          </p>
        </div>

        {/* Right Side: Vertical Timeline */}
        <div className="relative pl-8 md:pl-12 mt-8 lg:mt-0">
          {/* Vertical Line */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#00A1E4]/30 ml-[5px] md:ml-[7px]" />

          <div className="space-y-12 md:space-y-16">
            {timeline.items.map((item: any, idx: number) => {
              const isExpanded = expandedIndex === idx || hoveredIndex === idx;
              
              return (
                <div key={idx} className="relative">
                  {/* Timeline Dot */}
                  <div className={`absolute -left-[35px] md:-left-[47px] top-1.5 w-3 h-3 md:w-4 md:h-4 rounded-full border-4 border-white shadow-sm z-10 transition-colors duration-300 ${isExpanded ? 'bg-[#00A1E4]' : 'bg-slate-200'}`} />

                  <div 
                    className="flex flex-col cursor-pointer group"
                    onClick={() => toggleItem(idx)}
                    onMouseEnter={() => handleMouseEnter(idx)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="flex items-center justify-between gap-4 mb-1 md:mb-2 text-[#00A1E4]">
                      <span className="text-base md:text-lg font-bold">
                        {item.year}
                      </span>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-slate-400 group-hover:text-[#00A1E4]"
                      >
                        <ChevronDown size={20} />
                      </motion.div>
                    </div>
                    
                    <h3 className={`text-black font-plus-jakarta font-medium text-[20px] leading-[28px] sm:text-[22px] sm:leading-[30px] md:text-[24px] md:leading-[32px] tracking-normal mb-2 md:mb-3 transition-colors duration-300 ${isExpanded ? 'text-[#00A1E4]' : 'text-slate-900'}`}>
                      {item.title}:
                    </h3>
                    <p className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[18px] md:text-[18px] md:leading-[22px] tracking-normal mb-1 md:mb-2">
                      {item.description}
                    </p>
                    
                    <AnimatePresence>
                      {isExpanded && item.image && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.4, ease: "easeInOut" }}
                          className="w-full max-w-[500px] rounded-[24px] overflow-hidden shadow-lg"
                        >
                          <Image 
                            src={item.image} 
                            alt={item.title} 
                            width={800}
                            height={450}
                            className="w-full h-auto object-cover"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Timeline;

