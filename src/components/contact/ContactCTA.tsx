"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import contactData from "@/data/contact.json";

const ContactCTA = () => {
  const { ctaBanner } = contactData;

  return (
    <section className="py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-primary-navy rounded-3xl md:rounded-[40px] overflow-hidden flex flex-col lg:flex-row min-h-fit md:min-h-[450px]">
          {/* Left Side: Image */}
          <div className="lg:w-1/2 relative min-h-[250px] sm:min-h-[300px] lg:min-h-[450px]">
            <Image 
              src={ctaBanner.image} 
              alt="Pharma-C Storefront" 
              fill 
              className="object-cover"
            />
          </div>
 
          {/* Right Side: Content */}
          <div className="lg:w-1/2 p-8 md:p-12 lg:p-20 flex flex-col justify-center space-y-6 text-center lg:text-left items-center lg:items-start">
            <h2 className="text-white font-plus-jakarta font-medium text-[28px] leading-[34px] sm:text-[32px] sm:leading-[40px] md:text-[36px] md:leading-[44px] lg:text-[38px] lg:leading-[46px] tracking-normal">
              {ctaBanner.title}
            </h2>
            <p className="text-white font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal">
              {ctaBanner.description}
            </p>
            <div className="pt-2 md:pt-4">
              <button className="inline-flex items-center gap-2 bg-white text-primary-navy px-6 py-3 rounded-xl  font-bold font-plus-jakarta hover:bg-opacity-90 transition group text-sm md:text-base">
                {ctaBanner.button}
                <div className="w-6 h-6 md:w-8 md:h-8 bg-primary-blue rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
