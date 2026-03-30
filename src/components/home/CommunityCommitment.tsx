import React from "react";
import Image from "next/image";
import data from "@/data/home.json";

const CommunityCommitment = () => {
  const { communityCommitment } = data;

  return (
    <section className="py-24 bg-[#142C4C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-4">
            {communityCommitment.title}
          </h2>
          <p className="text-gray-300 leading-relaxed">
            {communityCommitment.description}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {communityCommitment.items.map((item, index) => (
            <div key={index} className="group">
              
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

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CommunityCommitment;