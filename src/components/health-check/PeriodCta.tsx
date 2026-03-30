"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PeriodCtaProps {
  title?: string;
  description?: string;
}

const PeriodCta = ({ 
  title = "Ready for a Healthier Tomorrow?", 
  description = "Join thousands of satisfied customers who trust Pharma-C Pharmacy for their healthcare needs." 
}: PeriodCtaProps) => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-primary-blue rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-primary-blue/20">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight font-heading">
              {title}
            </h2>
            <p className="text-white/80 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
              {description}
            </p>
            <div className="pt-4">
              <Link
                href="/branches"
                className="inline-flex items-center gap-3 bg-primary-navy text-white px-10 py-5 rounded-full font-bold hover:bg-[#1a2b4d] active:scale-95 transition-all shadow-xl shadow-black/20"
              >
                Find Branch
                <div className="bg-primary-blue rounded-full p-1">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PeriodCta;
