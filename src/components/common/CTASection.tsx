"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  className?: string;
}

const CTASection: React.FC<CTASectionProps> = ({ 
  title = "Ready for a Healthier Tomorrow?", 
  description = "Join thousands of satisfied customers who trust Medon Pharmacy for their healthcare needs.",
  buttonText = "Find Branch",
  buttonLink = "/branches",
  className = ""
}) => {
  return (
    <section className={`py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative bg-primary-blue rounded-[32px] md:rounded-[40px] overflow-hidden p-8 md:p-12 lg:p-20 shadow-2xl shadow-primary-blue/20"
        >
          {/* Decorative Blur Elements */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-navy/5 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10 text-center space-y-6 md:space-y-8 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl  font-bold text-white tracking-tight leading-tight font-plus-jakarta">
              {title}
            </h2>
            <p className="text-white/85 text-base md:text-lg lg:text-xl font-medium leading-relaxed max-w-2xl mx-auto font-satoshi">
              {description}
            </p>
            <div className="pt-4 flex justify-center">
              <Link href={buttonLink}>
                <button className="inline-flex items-center gap-5 bg-primary-navy text-white px-8 py-3 rounded-2xl hover:bg-primary-navy/90 transition-all group cursor-pointer shadow-xl border-none outline-none">
                  <span className="text-base font-bold font-plus-jakarta tracking-wide">
                    {buttonText}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-primary-blue flex items-center justify-center group-hover:translate-x-1 transition-all">
                    <ArrowRight className="w-5 h-5 text-white" strokeWidth={3} />
                  </div>
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
