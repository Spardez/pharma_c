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
    <Link href={`/career/${job.slug || job.id}`} className="block">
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
      className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm transition-all duration-300 space-y-6 flex flex-col justify-between cursor-pointer"
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-0">
          <div className="space-y-1">
            <h3 className="text-lg md:text-xl font-bold text-primary-navy font-plus-jakarta leading-snug">
              {job.title}
            </h3>
            <p className="text-primary-blue text-sm md:text-base font-medium font-satoshi">
              {job.type}
            </p>
          </div>
          <div className="w-full sm:w-auto px-5 py-2 rounded-lg border border-primary-blue text-primary-blue font-bold text-sm hover:bg-primary-blue hover:text-white transition flex items-center justify-center">
            Apply Now
          </div>
        </div>
        
        <p className="text-text-secondary font-satoshi text-xs md:text-sm leading-relaxed border-t border-gray-100 pt-4">
          {job.description}
        </p>
      </div>

      <div className="space-y-3 pt-4">
        <div className="flex items-center gap-2 text-text-secondary font-satoshi text-[10px] md:text-xs">
          <MapPin className="w-4 h-4 text-primary-blue shrink-0" />
          <span>{job.location}</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-2 text-text-secondary font-satoshi text-[10px] md:text-xs">
            <Phone className="w-4 h-4 text-primary-blue shrink-0" />
            <span>{job.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary font-satoshi text-[10px] md:text-xs">
            <PhoneCall className="w-4 h-4 text-primary-blue shrink-0" />
            <span>{job.fax}</span>
          </div>
        </div>
      </div>
    </motion.div>
    </Link>
  );
};

export default JobCard;
