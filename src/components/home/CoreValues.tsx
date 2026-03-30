"use client";

import React from "react";
import Image from "next/image";
import data from "@/data/home.json";
import { ArrowRight } from "lucide-react";

const CoreValues = () => {
  const { coreValues } = data;

  return (
    <section className="py-24 bg-[#f5f7fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Image */}
          <div className="relative w-full h-[300px] md:h-[420px] rounded-3xl overflow-hidden">
            <Image
              src={coreValues.image}
              alt={coreValues.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-6 max-w-lg text-center lg:text-left mx-auto lg:mx-0">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {coreValues.title}
            </h2>

            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {coreValues.description}
            </p>

            <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#1e2a44] text-white rounded-xl font-medium shadow hover:bg-opacity-90 transition-all">
              About us
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CoreValues;