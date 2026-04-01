"use client";

import React from "react";
import Image from "next/image";
import blogsData from "@/data/blogs.json";
import { motion } from "framer-motion";

const BlogHero = () => {
  const { hero } = blogsData;

  return (
    <section className="relative h-[60vh] md:h-[90vh] min-h-[500px] w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={hero.backgroundImage}
          alt="Blog Hero"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-end pb-12 md:pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl text-left"
        >
          <h1
            className="text-white text-4xl sm:text-5xl md:text-7xl font-semibold mb-6 leading-tight font-plus-jakarta"
            style={{ textShadow: "0 2px 16px rgba(0,0,0,0.3)" }}
          >
            {hero.title}
          </h1>
          <p className="text-white/90 text-sm md:text-xl font-medium leading-relaxed max-w-2xl font-satoshi">
            {hero.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogHero;
