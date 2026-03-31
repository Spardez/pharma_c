"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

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
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`relative ${bgColor} rounded-[32px] md:rounded-[40px] overflow-hidden p-8 md:p-12 lg:p-24 shadow-xl`}
        >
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
              <button className="inline-flex items-center gap-5 bg-[#12284C] text-white pl-8 pr-2.5 py-2.5 rounded-2xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-lg border-none outline-none">
                <span className="text-base font-semibold font-plus-jakarta">{buttonText}</span>
                <div className="w-11 h-11 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
