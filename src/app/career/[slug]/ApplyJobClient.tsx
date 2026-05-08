"use client";

import React, { useState } from "react";
// import ApplyNowModal from "@/components/career/ApplyNowModal";

export default function ApplyJobClient({ jobId }: { jobId: string | number }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="px-8 py-4 bg-primary-blue text-white rounded-lg font-bold font-plus-jakarta hover:bg-blue-700 transition-colors shadow-lg shadow-primary-blue/30"
      >
        Apply Now
      </button>
      
      {/* 
      <ApplyNowModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedJobId={jobId} 
      />
      */}
    </>
  );
}
