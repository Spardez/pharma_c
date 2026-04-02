"use client";
import React from "react";
import data from "@/data/home.json";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const HealthTools = () => {
  const { healthTools } = data;


  return (
    <section className="py-20 bg-[#f5f7fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            initial: {},
            animate: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {healthTools.map((tool, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className=" overflow-hidden  transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full h-[400px] rounded-xl overflow-hidden group">
                <Image
                  src={tool.image}
                  alt={tool.title}
                  fill
                  className="object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="py-6 space-y-3">
                <h3 className="font-plus-jakarta font-semibold text-[18px] leading-[24px]  md:text-[20px] md:leading-[28px] lg:text-[24px] lg:leading-[32px] text-black">
                  {tool.title}
                </h3>

                <p className="font-satoshi font-normal text-[12px] leading-[20px] md:text-[14px] md:leading-[22px] lg:text-[16px] lg:leading-[24px] text-black">
                  {tool.description}
                </p>

                {/* Button */}
                <Link
                  href={tool.href || "#"}
                  className="mt-3 inline-flex items-center gap-4 bg-[#12284C] text-white pl-6 pr-2 py-1.5 rounded-xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-md"
                >
                  <span className="text-sm font-semibold">{tool.cta}</span>
                  <div className="w-8 h-8 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
                    <ArrowRight className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HealthTools;