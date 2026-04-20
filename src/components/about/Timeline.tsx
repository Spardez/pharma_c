"use client";
import React, { useState, useRef } from "react";
import aboutData from "@/data/about.json";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const Timeline = () => {
  const { timeline } = aboutData;
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef(0);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x < -50 && activeIndex < timeline.items.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else if (info.offset.x > 50 && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-black font-plus-jakarta font-medium text-[32px] md:text-[48px] leading-tight mb-6">
            {timeline.title}
          </h2>
          <p className="text-black font-satoshi font-normal text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            {timeline.description}
          </p>
        </div>

        {/* ───── DESKTOP ───── */}
        <div className="hidden md:block relative mb-12">
          <div className="absolute top-[60px] left-[16.66%] right-[16.66%] h-[5px] bg-gray-200 z-0" />

          <div className="grid grid-cols-3 gap-0 relative z-10">
            {timeline.items.map((item: any, idx: number) => (
              <div key={idx} className="flex flex-col items-center px-4">
                {/* Year and Node */}
                <div className="mb-12 flex flex-col items-center group">
                  <span className="text-[#00A1E4] font-plus-jakarta font-bold text-2xl md:text-3xl mb-6 transition-transform duration-300 group-hover:scale-110 leading-none">
                    {item.year}
                  </span>
                  
                  {/* Timeline Dot */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-[#00A1E4] border-4 border-white shadow-md z-10" />
                    {/* Pulsing effect on hover */}
                    <div className="absolute w-8 h-8 rounded-full bg-[#00A1E4]/20 scale-0 group-hover:scale-100 transition-transform duration-300 z-0" />
                  </div>
                </div>

                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, duration: 0.5 }}
                  className="bg-[#F8F9FA] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full w-full max-w-[350px]"
                >
                  {/* Image Section */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* Text Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-black font-plus-jakarta font-bold text-xl md:text-2xl md:leading-[26px] mb-4 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-black font-satoshi font-normal text-base md:text-lg leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* ───── MOBILE ───── */}
        <div className="md:hidden">

          {/* Timeline */}
          <div className="flex flex-col items-center mb-10 px-4">

            {/* Year — fixed center, swipes in/out */}
            <div className="overflow-hidden mb-6">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeIndex}
                  initial={{ opacity: 0, x: dragStartX.current < 0 ? 80 : -80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dragStartX.current < 0 ? -80 : 80 }}
                  transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                  className="text-[#00A1E4] font-plus-jakarta font-bold text-3xl leading-none block text-center"
                >
                  {timeline.items[activeIndex].year}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Line + Dot — dot always center, lines grow on each side */}
            <div className="relative w-full flex items-center justify-center h-5">

          {/* Left line */}
          <motion.div
            className="absolute h-[5px] bg-gray-200 rounded-full"
            style={{ right: "50%", left: 0 }}
            animate={{ opacity: activeIndex === 0 ? 0 : 1 }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          />

          {/* Dot — always exactly center */}
          <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#00A1E4] border-4 border-white shadow-md z-10 flex-shrink-0" />

          {/* Right line */}
          <motion.div
            className="absolute h-[5px] bg-gray-200 rounded-full"
            style={{ left: "50%", right: 0 }}
            animate={{ opacity: activeIndex === timeline.items.length - 1 ? 0 : 1 }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          />

        </div>
          </div>

          {/* Card */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: dragStartX.current < 0 ? 80 : -80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dragStartX.current < 0 ? -80 : 80 }}
                transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                className="bg-[#F8F9FA] rounded-xl overflow-hidden shadow-sm cursor-grab active:cursor-grabbing"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={timeline.items[activeIndex].image}
                    alt={timeline.items[activeIndex].title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-black font-plus-jakarta font-bold text-xl leading-tight mb-3">
                    {timeline.items[activeIndex].title}
                  </h3>
                  <p className="text-black font-satoshi font-normal text-base leading-relaxed">
                    {timeline.items[activeIndex].description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Timeline;


