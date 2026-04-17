"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPinned, PhoneCall } from "lucide-react";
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
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={currentSlide === 0}
              className="object-cover object-top"
              quality={90}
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
          className="flex flex-col md:grid md:grid-cols-[60%_40%] gap-10 items-start md:items-end text-left"
        >

          {/* LEFT — Badge + Title */}
          <div className="w-full self-end">
            <motion.span
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="block font-satoshi font-normal text-[22px] leading-[1.3] uppercase md:text-[24px] md:leading-[32px] lg:text-[28px] lg:leading-[36px] text-white mb-2.5"
            >
              {slide.badge}
            </motion.span>
            <motion.h1
              variants={{
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="font-bold text-[40px] leading-[1.2] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] text-white font-plus-jakarta"
              style={{ textShadow: "0 2px 16px rgba(0,0,0,0.18)" }}
            >
              {slide.title}
            </motion.h1>
          </div>

          {/* RIGHT — Controls */}
          <div className="flex flex-col items-start gap-5 w-full self-end max-w-sm ml-auto pr-4 md:pr-6 lg:pr-0">

            {/* View our Branches pill */}
            <motion.div
              variants={{
                initial: { opacity: 0, x: 20 },
                animate: { opacity: 1, x: 0 }
              }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="md:self-end"
            >
              <Link
                href="tel:800722335"
                className="flex items-center gap-3 bg-[#00A1E4] border-none rounded-[14px] pl-2 pr-5 py-2 cursor-pointer transition-all duration-300 hover:scale-[1.04] shadow-[0_6px_28px_rgba(0,0,0,0.12)]"
              >
                <div className="w-9 h-9 rounded-[9px] bg-[#ffffff] flex items-center justify-center text-[#00A1E4] flex-shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>

                <span className="font-semibold text-[14px] leading-[150%] md:text-[13px] md:leading-[140%] font-plus-jakarta text-white flex flex-col">
                  <span className="uppercase text-[11px] tracking-wide opacity-90">
                    toll free
                  </span>
                  <span className="text-[14px] md:text-[18px]">
                    800 722 335
                  </span>
                </span>
              </Link>
            </motion.div>

            {/* Description — large white text, left-aligned */}
            <motion.p
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white font-satoshi font-medium text-[20px] leading-[1.6] md:text-[22px] md:leading-[28px] lg:text-[23px] lg:leading-[30px] m-0 text-left"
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
              className="rounded-2xl w-full overflow-hidden cursor-pointer group flex h-[110px] border border-white/30 transition-all duration-300 hover:scale-[1.02] hover:border-white/50"
              style={{
                background: "rgba(255,255,255,0.18)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              }}
            >
              {/* LEFT side — icon + text */}
              <div className="flex flex-col justify-between p-4 flex-1 text-left">
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
    <Image
      src={slide.subCard.image}
      alt={slide.subCard.title || "icon"}
      width={28}
      height={28}
    />
  </div>
                <div>
                  <p className="font-satoshi font-bold text-[14px] leading-[20px] md:text-[18px] text-white mb-0.5">
                    {slide.subCard.title}
                  </p>
                  <span className="font-satoshi font-bold text-[16px] leading-[22px] md:text-[17px] text-[#0f2a5e]">
                    {slide.subCard.linkText}
                  </span>
                </div>
              </div>

              {/* RIGHT side — next slide image */}
              <div className="relative w-[120px] flex-shrink-0 overflow-hidden rounded-r-[15px]">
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