"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPinned } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import data from "@/data/home.json";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { heroSlides } = data;
  const slide = heroSlides[currentSlide];
  const nextIndex = (currentSlide + 1) % heroSlides.length;
  const nextSlide = heroSlides[nextIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt="Hero"
              fill
              className="object-cover object-center"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.26) 0%, rgba(0,0,0,0.08) 55%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-end pb-12 md:pb-[80px]">
        <motion.div 
          key={currentSlide}
          initial="initial"
          animate="animate"
          variants={{
            initial: { opacity: 0 },
            animate: { 
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="flex flex-col md:grid md:grid-cols-2 gap-8 items-start md:items-end text-left"
        >

          {/* LEFT — Badge + Title */}
          <div className="max-w-[500px] w-full">
            <motion.span 
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="block text-[11px] md:text-[13px] font-bold text-white/85 tracking-[0.13em] uppercase mb-2.5"
            >
              {slide.badge}
            </motion.span>
            <motion.h1
              variants={{
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight m-0"
              style={{ textShadow: "0 2px 16px rgba(0,0,0,0.18)" }}
            >
              {slide.title}
            </motion.h1>
          </div>

          {/* RIGHT — Controls */}
          <div className="flex flex-col items-center md:items-end gap-6 md:gap-4 w-full">

            {/* View our Branches pill */}
            <motion.div
              variants={{
                initial: { opacity: 0, x: 20 },
                animate: { opacity: 1, x: 0 }
              }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                href="/contact"
                className="flex items-center gap-3 bg-white/90 backdrop-blur-xl border-none rounded-[14px] pl-2 pr-5 py-2 cursor-pointer transition-all duration-300 hover:scale-[1.04] hover:bg-white shadow-[0_6px_28px_rgba(0,0,0,0.12)]"
              >
                <div className="w-9 h-9 rounded-[9px] bg-[#1a6bbf] flex items-center justify-center text-white flex-shrink-0">
                  <MapPinned className="w-4 h-4" />
                </div>
                <span className="text-[13px] font-bold text-[#1a2e5a]">View our Branches</span>
              </Link>
            </motion.div>

            {/* Description */}
            <motion.p 
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[14px] md:text-[15px] text-white/85 font-medium leading-[1.55] md:text-right max-w-[320px] m-0"
            >
              {slide.description}
            </motion.p>

            {/* INFO CARD */}
            <motion.div
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, delay: 0.5 }}
              onClick={() => setCurrentSlide(nextIndex)}
              className="rounded-xl w-full max-w-[320px] md:w-[300px] overflow-hidden cursor-pointer group flex h-24 md:h-[100px] border border-white/25 transition-all duration-300 hover:scale-[1.02] hover:border-white/50"
              style={{
                background: "rgba(255,255,255,0.13)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
              }}
            >
              {/* LEFT side — icon + text */}
              <div className="flex flex-col justify-between p-3 md:p-4 flex-1 text-left">
                <div className="w-8 h-8 rounded-[8px] bg-[#1a6bbf]/35 flex items-center justify-center flex-shrink-0">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2L2 7v1h20v-1L12 2zm0 8c-1.1 0-2 .9-2 2v7c0 1.1.9 2 2 2s2-.9 2-2v-7c0-1.1-.9-2-2-2zm-6 2c-1.1 0-2 .9-2 2v5c0 1.1.9 2 2 2s2-.9 2-2v-5c0-1.1-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2v5c0 1.1.9 2 2 2s2-.9 2-2v-5c0-1.1-.9-2-2-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[9px] md:text-[10.5px] font-bold text-white/65 uppercase tracking-[0.1em] m-0 mb-0.5">
                    {slide.subCard.title}
                  </p>
                  <span className="text-[13px] md:text-[14px] font-bold text-white leading-tight">
                    {slide.subCard.linkText}
                  </span>
                </div>
              </div>

              {/* RIGHT side — next slide image */}
              <div className="relative w-[90px] md:w-[110px] flex-shrink-0 overflow-hidden rounded-r-[11px]">
                <Image
                  src={nextSlide.image}
                  alt="Next slide"
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;