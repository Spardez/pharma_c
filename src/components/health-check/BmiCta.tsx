"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface BmiCtaProps {
  title: string;
  subtext: string;
  buttonText: string;
  buttonHref: string;
}

const BmiCta = ({ title, subtext, buttonText, buttonHref }: BmiCtaProps) => {
  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="bg-primary-blue rounded-[40px] p-8 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary-blue/20 group">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl group-hover:scale-110 transition-transform duration-700" />

          <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-plus-jakarta leading-tight">
              {title}
            </h2>
            <p className="text-lg md:text-xl font-medium opacity-90 leading-relaxed">
              {subtext}
            </p>
            <div className="pt-4">
              <Link
                href={buttonHref}
                className="inline-flex items-center gap-3 bg-primary-navy text-white px-8 py-5 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20 group"
              >
                {buttonText}
                <div className="bg-primary-blue rounded-full p-1 ml-1 group-hover:bg-white group-hover:text-primary-blue transition-colors">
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

export default BmiCta;
