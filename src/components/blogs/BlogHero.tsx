"use client";

import React from "react";
import Image from "next/image";
import blogsData from "@/data/blogs.json";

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
        <div className="max-w-2xl border-none">
          <h1
            className="text-5xl md:text-7xl font-bold text-white mb-6 font-plus-jakarta"
            style={{ textShadow: "0 2px 16px rgba(0,0,0,0.2)" }}
          >
            {hero.title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium leading-relaxed font-satoshi max-w-lg">
            {hero.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
