"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import data from "@/data/home.json";

const CommunityCommitment = () => {
  const { communityCommitment } = data;

  return (
    <section className="py-24 bg-[#142C4C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h2 className="font-plus-jakarta font-medium text-[28px] leading-[34px] text-center md:text-[36px] md:leading-[42px] lg:text-[40px] lg:leading-[48px] text-white mb-4">
            {communityCommitment.title}
          </h2>
          <p className="text-white font-satoshi font-normal text-[16px] leading-[24px] md:text-[18px] md:leading-[26px] lg:text-[18px] lg:leading-[26px]">
            {communityCommitment.description}
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            initial: {},
            animate: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {communityCommitment.items.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 0, scale: 0.95 },
                animate: { opacity: 1, scale: 1 }
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group"
            >
              {/* Image Card */}
              <div className="relative h-[200px] lg:h-[240px] rounded-xl overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Title BELOW image */}
              <h3 className="mt-4 text-white font-plus-jakarta font-medium text-[16px] leading-[28px] md:text-[18px] md:leading-[32px] lg:text-[18px] lg:leading-[30px]">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default CommunityCommitment;