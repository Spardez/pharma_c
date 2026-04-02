"use client";

import React from "react";
import { FlaskConical, Users, Stethoscope, MapPinned } from "lucide-react";
import servicesData from "@/data/services.json";
import Counter from "./Counter";
import { motion } from "framer-motion";

const iconMap = {
  flask: <FlaskConical className="w-12 h-12 stroke-[1.5]" />,
  users: <Users className="w-12 h-12 stroke-[1.5]" />,
  "user-check": <Stethoscope className="w-12 h-12 stroke-[1.5]" />,
  "map-pin": <MapPinned className="w-12 h-12 stroke-[1.5]" />,
};

const ServiceStats = () => {
  const { stats } = servicesData.servicesSection;

  return (
    <section className="py-16 md:py-20 bg-primary-navy text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, staggerChildren: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 md:gap-12 text-center"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              {/* Icon Container */}
              <div className="mb-4 md:mb-6 opacity-90 scale-75 md:scale-100">
                {iconMap[stat.icon as keyof typeof iconMap]}
              </div>
              
              {/* Value */}
              <div className="font-plus-jakarta font-medium text-[28px] leading-[30px] sm:text-[32px] sm:leading-[34px] md:text-[36px] md:leading-[38px] lg:text-[40px] lg:leading-[43px] tracking-normal text-center mb-1 md:mb-2 text-[#FFFFFF]">
                <Counter end={stat.value} />
                <span>{stat.suffix}</span>
              </div>
              
              {/* Label */}
              <p className="text-white font-satoshi font-medium text-[16px] leading-[24px] sm:text-[17px] sm:leading-[25px] md:text-[18px] md:leading-[26px] tracking-normal">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceStats;
