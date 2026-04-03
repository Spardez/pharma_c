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
    <section className="py-24 bg-[#f5f7fa] overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full h-[300px] md:h-[420px] rounded-3xl overflow-hidden"
          >
            <Image
              src={coreValues.image}
              alt={coreValues.title}
              fill
              className="object-cover"
            />
          </motion.div>
          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="space-y-6 max-w-lg text-center lg:text-left mx-auto lg:mx-0"
          >
            <h2 className="font-plus-jakarta font-medium text-[32px] leading-[1.2] md:text-[36px] md:leading-[42px] lg:text-[40px] lg:leading-[48px] text-black">
              {coreValues.title}
            </h2>

            <p className="text-black font-satoshi font-normal text-[18px] leading-[1.6] md:text-[18px] md:leading-[26px] lg:text-[20px] lg:leading-[28px]">
              {coreValues.description}
            </p>

            <Link
              href={{ pathname: '/about', hash: 'core-values' }}
              className="inline-flex items-center gap-4 bg-[#12284C] text-white pl-8 pr-2 py-2 rounded-2xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-md w-fit mx-auto lg:mx-0"
            >
              <span className="text-base font-semibold">About us</span>
              <div className="w-10 h-10 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
                <ArrowRight className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
            </Link>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default CoreValues;