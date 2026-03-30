import React from "react";
import data from "@/data/home.json";
import Image from "next/image";

const HealthTools = () => {
  const { healthTools } = data;


  return (
    <section className="py-20 bg-[#f5f7fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {healthTools.map((tool, index) => (
            <div
              key={index}
              className=" overflow-hidden  transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full h-[400px] rounded-xl">
                <Image
                  src={tool.image}
                  alt={tool.title}
                  fill
                  className="object-cover  rounded-2xl"
                />
              </div>

              {/* Content */}
              <div className="py-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">
                  {tool.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {tool.description}
                </p>

                {/* Button */}
                <button className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 bg-[#1e2a44] text-white text-sm font-medium rounded-lg shadow hover:bg-blue-600 transition-all">
                  {tool.cta}
                  <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthTools;