"use client";

import React from "react";
import blogsData from "@/data/blogs.json";
import { motion } from "framer-motion";
import Image from "next/image";

const BlogHero = () => {
  const { hero } = blogsData;

  return (
    <section className="relative h-[60vh] md:h-[80vh] min-h-[500px] w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero.backgroundImage}
          alt="Blog Hero"
          fill
          priority
          className="object-cover object-top"
          quality={90}
        />
      </div>

      {/* Layer 1: Dark base — #00000036 */}
      <div className="absolute inset-0" style={{ background: "#00000036" }} />
      {/* Layer 2: Brand blue tint — #01A0E32E */}
      <div className="absolute inset-0" style={{ background: "#01A0E32E" }} />
      {/* Layer 3: Directional gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(61.04deg, rgba(0, 0, 0, 0.24) 9.48%, rgba(102, 102, 102, 0.24) 41.56%)",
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
            className="font-plus-jakarta font-bold text-[32px] leading-[36px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[60px] lg:leading-[68px] tracking-normal text-left text-white mb-6"
          >
            {hero.title}
          </h1>
          <p className="font-satoshi text-white font-normal text-[16px] leading-[22px] sm:text-[16px] sm:leading-[24px] md:text-[20px] md:leading-[26px] tracking-normal max-w-2xl">
            {hero.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogHero;
