"use client";

import React from "react";
import { Phone, MapPin, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

interface Job {
  id: number;
  slug?: string;
  title: string;
  type: string;
  description: string;
  location: string;
  phone: string;
  fax: string;
}

const JobCard: React.FC<{ job: Job }> = ({ job }) => {
  return (
    <Link href={`/career/${job.slug || job.id}`} className="block h-full">
      <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ 
        y: -8, 
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        borderColor: "rgba(29, 78, 216, 0.2)"
      }}
      className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm transition-all duration-300 space-y-6 flex flex-col justify-between cursor-pointer h-full"
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-0">
          <div className="space-y-1">
            <h3 className="text-black font-plus-jakarta font-medium text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal">
              {job.title}
            </h3>
            <p className="text-black font-satoshi font-normal text-[14px] leading-[20px] sm:text-[15px] sm:leading-[24px] md:text-[16px] md:leading-[28px] tracking-normal">
              {job.type}
            </p>
          </div>
          <div className="w-full sm:w-auto px-5 py-2 rounded-lg border border-primary-blue text-primary-blue font-bold text-sm hover:bg-primary-blue hover:text-white transition flex items-center justify-center">
            Apply Now
          </div>
        </div>
        
        <p className="text-black font-satoshi font-normal text-[14px] leading-[20px] sm:text-[15px] sm:leading-[22px] md:text-[16px] md:leading-[24px] tracking-normal border-t border-gray-100 pt-4">
          {job.description}
        </p>
      </div>

      <div className="space-y-3 pt-4">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
        <div className="flex items-center gap-2 text-text-secondary font-satoshi text-[10px] md:text-xs">
          <MapPin className="w-4 h-4 text-primary-blue shrink-0" />
          <span className=" text-black">{job.location}</span>
        </div>
          <div className="flex items-center gap-2 text-text-secondary font-satoshi text-[10px] md:text-xs">
            <Phone className="w-4 h-4 text-primary-blue shrink-0" />
            <span className=" text-black">{job.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary font-satoshi text-[10px] md:text-xs">
            <PhoneCall className="w-4 h-4 text-primary-blue shrink-0" />
            <span className=" text-black">{job.fax}</span>
          </div>
        </div>
      </div>
    </motion.div>
    </Link>
  );
};

export default JobCard;
