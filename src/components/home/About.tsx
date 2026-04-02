"use client";

import React from "react";
import { Heart, Pill, Users, BadgeCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import data from "@/data/home.json";
import Link from "next/link";

const iconMap = {
  "user-check": <BadgeCheck className="w-10 h-10" />,
  heart: <Heart className="w-10 h-10" />,
  pill: <Pill className="w-10 h-10" />,
  users: <Users className="w-10 h-10" />,
};

const About = () => {
  const { serviceHighlights } = data;

  return (
    <section className="py-20 bg-[#ffffff]">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="font-plus-jakarta font-semibold text-[20px] leading-[28px] text-center uppercase md:text-[24px] md:leading-[32px] lg:text-[28px] lg:leading-[36px] mb-4">
          About Us
        </h2>

        {/* Description */}
        <p className="text-[#3C3C3C] max-w-5xl mx-auto font-satoshi font-normal text-[24px] leading-[32px] text-center md:text-[28px] md:leading-[36px] lg:text-[32px] lg:leading-[40px] mb-12">
          Unlike large chains, PharmC combines global pharmacy standards with neighborhood care — where certified pharmacists know you by name, not just your prescription.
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
                  rounded-xl border p-6  text-left 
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
                <h3 className="font-plus-jakarta font-semibold text-[16px] leading-[22px] md:text-[18px] md:leading-[24px] lg:text-[20px] lg:leading-[28px] mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-satoshi font-normal text-[12px] leading-[20px] md:text-[14px] md:leading-[22px] lg:text-[16px] lg:leading-[24px">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Button */}
        <div className="flex justify-center mt-12">
          <Link href={"/about"} className="inline-flex items-center gap-4  text-[#12284C] px-8 py-3 rounded-xl border transition-all group cursor-pointer shadow-md">
            <span className="text-sm font-bold">About us</span>
            <div className="w-7 h-7 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
              <ArrowRight className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;