"use client";
import React from "react";
import aboutData from "@/data/about.json";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const TeamSection = () => {
  const { team } = aboutData;

  return (
    <section className="py-12 md:py-20 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex items-center justify-center text-center rounded-[32px] overflow-hidden group shadow-xl"
        >
          {/* Background Image */}
          <Image 
            src={team.image} 
            alt="Our Team" 
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/45" />

          {/* Content */}
          <div className="relative z-10 px-8 md:py-12 max-w-4xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-white font-plus-jakarta font-medium text-[28px] leading-[32px] md:text-[34px] md:leading-[40px] lg:text-[40px] lg:leading-[28px] mb-6"
            >
              {team.title}
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white font-satoshi font-normal text-[16px] leading-[20px] md:text-[18px] md:leading-[28px] lg:text-[20px] lg:leading-[28px] max-w-4xl mx-auto mb-10"
            >
              {team.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {team.cta && (
                <Link 
                  href="/about/team" 
                  className="inline-flex items-center gap-4 bg-[#0F172A]/90 hover:bg-[#0F172A] text-white px-6 py-3 rounded-xl transition-all duration-300 group/btn shadow-lg backdrop-blur-sm"
                >
                  <span className="font-plus-jakarta font-medium text-[16px]">{team.cta}</span>
                  <div className="bg-[#00A1E4] p-1.5 rounded-full transition-transform duration-300 group-hover/btn:translate-x-1">
                    <ArrowRight size={18} className="text-white" />
                  </div>
                </Link>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;

