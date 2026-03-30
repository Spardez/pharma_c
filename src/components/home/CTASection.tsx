import React from "react";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  bgColor?: string;
}

const CTASection: React.FC<CTASectionProps> = ({ 
  title = "Ready for a Healthier Tomorrow?", 
  description = "Visit your nearest Pharma-C branch today or talk to our experts for personalized health guidance.",
  buttonText = "Find Branch",
  bgColor = "bg-primary-blue"
}) => {
  return (
    <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className={`relative ${bgColor} rounded-[32px] md:rounded-[40px] overflow-hidden p-8 md:p-12 lg:p-24 shadow-xl`}>
          {/* Decorative Blur */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-navy/5 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10 text-center space-y-6 md:space-y-8 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-tight font-plus-jakarta">
              {title}
            </h2>
            <p className="text-white/80 text-sm md:text-base lg:text-xl font-medium leading-relaxed font-satoshi">
              {description}
            </p>
            <div className="pt-4 flex justify-center">
              <button className="flex items-center gap-3 bg-primary-navy text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold font-plus-jakarta hover:bg-opacity-90 transition group shadow-lg text-sm md:text-base">
                {buttonText}
                <div className="w-5 h-5 md:w-6 md:h-6 bg-primary-blue rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
