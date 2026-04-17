"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import data from "@/data/home.json";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const BranchLocations = () => {
  const { branchLocations } = data;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:p-6 lg:p-12 bg-[#FBFAFA] rounded-3xl">
        <div className="flex flex-col lg:flex-row items-center gap-16 ">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-2/5 space-y-8 order-2 lg:order-1"
          >
            <h2 className="font-medium text-[28px] leading-[34px]  md:text-[36px] md:leading-[42px] lg:text-[40px] lg:leading-[48px] font-plus-jakarta text-black">
              {branchLocations.title}
            </h2>
            <p className="text-black font-satoshi font-normal text-[16px] leading-[24px] md:text-[18px] md:leading-[26px] lg:text-[20px] lg:leading-[28px]">
              {branchLocations.subtext}
            </p>
            <div className="pt-4">
              <Link href={"/branches"} className="inline-flex items-center gap-5 bg-[#12284C] text-white pl-8 pr-2.5 py-2.5 rounded-2xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-lg outline-none border-none">
                <span className="text-base font-bold font-plus-jakarta">{branchLocations.cta}</span>
                <div className="w-11 h-11 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
              </Link >
            </div>
          </motion.div>

          {/* Image Container */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:w-3/5 order-1 lg:order-2 relative h-[350px] lg:h-[450px] w-full"
          >
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-gray-100 shadow-xl">
              <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                <span className="text-primary-navy/20 font-bold uppercase tracking-widest">Branch Office Image</span>
                <Image
                  src={branchLocations.image}
                  alt="Branch Locations"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BranchLocations;
