"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import teamData from "@/data/team.json";

const TeamGrid = () => {
  const { intro, team } = teamData;

  return (
    <section className="py-20 bg-[#F9FAFB]">
      <div className="max-w-8xl mx-auto px-4 md:px-14">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-plus-jakarta font-medium text-black mb-4"
          >
            {intro.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-black font-satoshi text-[20px] leading-[28px] max-w-sm mx-auto"
          >
            {intro.description}
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-1">
          {team.map((member: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-4"
            >
              {/* Member Image */}
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-6 bg-gray-50">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Member Info */}
              <div className="space-y-1">
                <div className="flex font-jakarta font-medium text-[14px] sm:text-[15px] md:text-[16px] leading-[20px] sm:leading-[22px] md:leading-[24px]">
                  <span className="w-24 shrink-0">Name</span>
                  <span className="shrink-0 mr-2">:</span>
                  <span className="flex-1 min-w-0">{member.name}</span>
                </div>

                <div className="flex font-jakarta font-medium text-[14px] sm:text-[15px] md:text-[16px] leading-[20px] sm:leading-[22px] md:leading-[24px]">
                  <span className="w-24 shrink-0">Designation</span>
                  <span className="shrink-0 mr-2">:</span>
                  <span className="flex-1 min-w-0">{member.designation}</span>
                </div>

                <div className="flex font-jakarta font-medium text-[14px] sm:text-[15px] md:text-[16px] leading-[20px] sm:leading-[22px] md:leading-[24px]">
                  <span className="w-24 shrink-0">License No</span>
                  <span className="shrink-0 mr-2">:</span>
                  <span className="flex-1 min-w-0">{member.license}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamGrid;
