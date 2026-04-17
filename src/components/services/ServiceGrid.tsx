"use client";

import React from "react";
import Image from "next/image";
import servicesData from "@/data/services.json";
import { motion } from "framer-motion";

const ServiceGrid = () => {
  const { servicesSection } = servicesData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    },
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="font-plus-jakarta font-medium text-[28px] leading-[28px] sm:text-[32px] sm:leading-[28px] md:text-[36px] md:leading-[28px] lg:text-[40px] lg:leading-[28px] tracking-normal text-black  mb-4 md:mb-6">
            {servicesSection.title}
          </h2>
          <p className="font-satoshi text-black font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-left">
            {servicesSection.description}
          </p>
        </motion.div>
 
        {/* 3-Column Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-stretch"
        >
          {/* Left Column */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-3xl border border-gray-200 p-6 md:p-10 shadow-sm hover:shadow-md transition-all h-full flex flex-col order-1"
          >
            <div className="flex flex-col justify-between h-full">
              {servicesSection.leftColumn.map((service: any, index: number) => (
                <React.Fragment key={index}>
                  <div className="py-4 md:py-6 first:pt-0 last:pb-0 flex flex-col items-start">
                    {service.image && (
                      <div className="mb-4">
                        <Image
                          src={service.image}
                          alt={service.title}
                          width={48}
                          height={48}
                          className="object-contain"
                        />
                      </div>
                    )}
                    <h3 className="font-plus-jakarta font-medium text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-black text-left mb-2 md:mb-4">
                      {service.title}
                    </h3>
                    <p className="font-satoshi font-normal text-[14px] leading-[20px] sm:text-[15px] sm:leading-[22px] md:text-[16px] md:leading-[24px] tracking-normal text-left">
                      {service.description}
                    </p>
                  </div>

                  {index < servicesSection.leftColumn.length - 1 && (
                    <div className="border-t border-gray-200 my-4 md:my-6 w-full" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>

          {/* Middle Column (Image) */}
          <motion.div 
            variants={itemVariants}
            className="relative min-h-[300px] md:min-h-[400px] h-auto rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-xl order-2"
          >
            <Image
              src={servicesSection.middleImage}
              alt="Pharmacist"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Right Column */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-3xl border border-gray-200 p-6 md:p-10 shadow-sm hover:shadow-md transition-all h-full flex flex-col order-3"
          >
            <div className="flex flex-col justify-between h-full">
              {servicesSection.rightColumn.map((service: any, index: number) => (
                <React.Fragment key={index}>
                  <div className="py-4 md:py-6 first:pt-0 last:pb-0 flex flex-col items-start">
                    {service.image && (
                      <div className="mb-4">
                        <Image
                          src={service.image}
                          alt={service.title}
                          width={48}
                          height={48}
                          className="object-contain"
                        />
                      </div>
                    )}
                    <h3 className="font-plus-jakarta font-medium text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-black text-left mb-2 md:mb-4">
                      {service.title}
                    </h3>
                    <p className="font-satoshi font-normal text-[14px] leading-[20px] sm:text-[15px] sm:leading-[22px] md:text-[16px] md:leading-[24px] tracking-normal text-left">
                      {service.description}
                    </p>
                  </div>

                  {index < servicesSection.rightColumn.length - 1 && (
                    <div className="border-t border-gray-200 my-4 md:my-6 w-full" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceGrid;
