"use client";

import React from "react";
import { Heart, Pill, Users, BadgeCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import data from "@/data/home.json";
import Link from "next/link";
import Image from "next/image";



const About = () => {
  const { serviceHighlights } = data;

  return (
    <section className="py-20 bg-[#F8F7F7]">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="font-plus-jakarta font-semibold text-[20px] leading-[28px] text-center uppercase md:text-[24px] md:leading-[32px] lg:text-[28px] lg:leading-[36px] mb-4">
          About Us
        </h2>

        {/* Description */}
        <p className="text-[#3C3C3C] max-w-5xl mx-auto font-satoshi font-normal text-[24px] leading-[1.5] text-center md:text-[28px] md:leading-[1.4] lg:text-[32px] lg:leading-[1.3] mb-12">
          Unlike large chains, Pharm C combines global pharmacy standards with neighborhood care — where certified pharmacists know you by name, not just your prescription.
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
                className="rounded-xl p-6 text-gray-800"
              >
                {/* Icon */}
                <div className="mb-8 flex items-center justify-center">
                  <Image
                    src={service.image}
                    alt={`img${index}`}
                    width={48}
                    height={48}
                    className="object-contain transition group-hover:brightness-0 group-hover:invert"
                  />
                </div>

                {/* Title */}
                <h3 className="font-plus-jakarta font-semibold text-[20px] leading-[1.4] text-center">
                  {service.title}
                </h3>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Button */}
        <div className="flex justify-center mt-12">
          <Link href={"/about/aboutus"} className="inline-flex items-center gap-4  text-[#12284C] px-8 py-3 rounded-xl border transition-all group cursor-pointer shadow-md">
            <span className="text-sm font-bold">Know More</span>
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