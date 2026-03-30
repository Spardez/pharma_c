"use client";

import React from "react";
import { Heart, Pill, Users, BadgeCheck, ArrowRight } from "lucide-react";
import data from "@/data/home.json";

const iconMap = {
  "user-check": <BadgeCheck className="w-5 h-5" />,
  heart: <Heart className="w-5 h-5" />,
  pill: <Pill className="w-5 h-5" />,
  users: <Users className="w-5 h-5" />,
};

const About = () => {
  const { serviceHighlights } = data;

  return (
    <section className="py-20 bg-[#f6f7f9]">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        {/* Heading */}
        <h2 className="text-sm font-semibold tracking-wide uppercase text-gray-800 mb-4">
          About Us
        </h2>

        {/* Description */}
        <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed mb-12">
          Unlike large chains, PharmC combines global pharmacy standards with
          neighborhood care — where certified pharmacists know you by name,
          not just your prescription.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {serviceHighlights.map((service, index) => {
            const isFirst = index === 0;

            return (
              <div
  key={index}
  className="
    rounded-xl border p-6 text-left 
    bg-white text-gray-800 border-gray-200
    transition-all duration-300
    hover:bg-primary-blue hover:text-white hover:border-primary-blue hover:shadow-md
    group
  "
>
                {/* Icon */}
                <div className="mb-4 text-primary-blue group-hover:text-white">
  {iconMap[service.icon as keyof typeof iconMap]}
</div>

                {/* Title */}
                <h3 className="font-semibold text-sm mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs leading-relaxed text-gray-500 group-hover:text-blue-100">
  {service.description}
</p>
              </div>
            );
          })}
        </div>

        {/* Button */}
        <button className="inline-flex items-center gap-2 px-5 py-2 rounded-md border border-gray-300 text-sm text-gray-700 hover:bg-gray-100 transition">
          About us
          <span className="w-5 h-5 flex items-center justify-center rounded-full bg-primary-blue text-white text-xs">
            <ArrowRight/>
          </span>
        </button>
      </div>
    </section>
  );
};

export default About;