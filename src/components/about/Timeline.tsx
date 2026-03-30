import React from "react";
import aboutData from "@/data/about.json";

const Timeline = () => {
  const { timeline } = aboutData;

  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        
        {/* Left Side: Sticky Title and Description */}
        <div className="lg:sticky lg:top-32 h-fit text-center lg:text-left">
          <h2 className="text-slate-900 text-3xl md:text-5xl font-semibold mb-6 md:mb-8">
            {timeline.title}
          </h2>
          <p className="text-slate-600 text-base md:text-xl leading-relaxed max-w-md mx-auto lg:mx-0">
            {timeline.description}
          </p>
        </div>

        {/* Right Side: Vertical Timeline */}
        <div className="relative pl-8 md:pl-12 mt-8 lg:mt-0">
          {/* Vertical Line */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#00A1E4]/30 ml-[5px] md:ml-[7px]" />

          <div className="space-y-12 md:space-y-16">
            {timeline.items.map((item: any, idx: number) => (
              <div key={idx} className="relative">
                {/* Timeline Dot */}
                <div className="absolute -left-[35px] md:-left-[47px] top-1.5 w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#00A1E4] border-4 border-white shadow-sm z-10" />

                <div className="flex flex-col">
                  <span className="text-[#00A1E4] text-base md:text-lg font-bold mb-1 md:mb-2">
                    {item.year}
                  </span>
                  <h3 className="text-slate-900 text-xl md:text-2xl font-bold mb-2 md:mb-3">
                    {item.title}:
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                    {item.description}
                  </p>
                  
                  {item.image && (
                    <div className="w-full max-w-[500px] rounded-[24px] overflow-hidden shadow-lg mt-2">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Timeline;
