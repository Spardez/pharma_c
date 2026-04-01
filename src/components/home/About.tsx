"use client";

import React from "react";
import { Heart, Pill, Users, BadgeCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import data from "@/data/home.json";

const iconMap = {
  "user-check": <BadgeCheck className="w-8 h-8" />,
  heart: <Heart className="w-8 h-8" />,
  pill: <Pill className="w-8 h-8" />,
  users: <Users className="w-8 h-8" />,
};

const About = () => {
  const { serviceHighlights } = data;

  return (
    <section className="py-20 bg-[#f6f7f9]">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        {/* Heading */}
        <h2 className="text-sm font-semibold tracking-wide uppercase text-gray-800 mb-4">
          About Us
        </h2>

        {/* Description */}
        <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed mb-12">
          Unlike large chains, PharmC combines global pharmacy standards with
          neighborhood care — where certified pharmacists know you by name,
          not just your prescription.
        </p>

        {/* Cards */}
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            initial: {},
            animate: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {serviceHighlights.map((service, index) => {
            return (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="
                  rounded-xl border p-6 text-left 
                  bg-white text-gray-800 border-gray-200
                  transition-all duration-300
                  hover:bg-primary-blue hover:text-white hover:border-primary-blue hover:shadow-md
                  group
                "
              >
                {/* Icon */}
                <div className="mb-4 text-primary-blue group-hover:text-white">
                  {iconMap[service.icon as keyof typeof iconMap]}
                </div>

                {/* Title */}
                <h3 className="font-semibold text-lg mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-base leading-relaxed text-gray-500 group-hover:text-blue-100">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Button */}
        <div className="flex justify-center mt-12">
          <button className="inline-flex items-center gap-4 bg-[#12284C] text-white pl-8 pr-2 py-2 rounded-2xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-md">
            <span className="text-base font-semibold">About us</span>
            <div className="w-10 h-10 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
              <ArrowRight className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;