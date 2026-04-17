"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import data from "@/data/home.json";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CoreValues = () => {
  const { coreValues } = data;

  return (
    <section className="relative min-h-[800px] flex items-center py-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={coreValues.bgImage}
          alt="Pharmacy background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-blue-950/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-plus-jakarta font-medium text-[32px] leading-[1.2] md:text-[36px] md:leading-[42px] lg:text-[40px] lg:leading-[48px] text-white"
          >
            {coreValues.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-Satoshi text-white font-normal tracking-normal text-center text-base leading-6 md:text-[18px] md:leading-7 lg:text-[20px] lg:leading-7"
          >
            {coreValues.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <Link
              href={{ pathname: '/about/aboutus', hash: 'core-values' }}
              className="inline-flex items-center gap-4 bg-[#12284C] text-white pl-8 pr-2 py-2 rounded-xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-md w-fit mx-auto lg:mx-0"
            >
              <span className="text-base font-semibold">{coreValues.cta}</span>
              <div className="w-10 h-10 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
                <ArrowRight className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Glassmorphic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {coreValues.items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="relative group h-full"
            >
              <div className="h-full bg-white/20 backdrop-blur-xs border border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-6 transition-all">
                <div className="relative w-24 h-24 mb-2">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain brightness-0 invert"
                  />
                </div>
                <h3 className=" font-plus-jakarta font-medium text-[16px] leading-6 text-center sm:text-[18px] sm:leading-7 md:text-[20px] md:leading-7 text-white">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
