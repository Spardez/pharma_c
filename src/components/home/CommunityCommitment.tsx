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
          className="text-center mb-16 max-w-xl mx-auto"
        >
          <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-4">
            {communityCommitment.title}
          </h2>
          <p className="text-gray-300 leading-relaxed">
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
              <h3 className="mt-4 text-white text-sm lg:text-base leading-snug">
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