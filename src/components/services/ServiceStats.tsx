"use client";

import React from "react";
import { FlaskConical, Users, Stethoscope, MapPinned } from "lucide-react";
import servicesData from "@/data/services.json";
import Counter from "./Counter";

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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 md:gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Icon Container */}
              <div className="mb-4 md:mb-6 opacity-90 scale-75 md:scale-100">
                {iconMap[stat.icon as keyof typeof iconMap]}
              </div>
              
              {/* Value */}
              <div className="text-3xl md:text-5xl font-bold font-plus-jakarta mb-1 md:mb-2 text-[#00A1E4]">
                <Counter end={stat.value} />
                <span>{stat.suffix}</span>
              </div>
              
              {/* Label */}
              <p className="text-white/70 font-satoshi text-[10px] md:text-sm uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceStats;
