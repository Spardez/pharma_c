"use client";

import React from "react";
import careerData from "@/data/career.json";
import JobCard from "./JobCard";

const JobGrid = () => {
  const { joinOurTeam } = careerData;

  return (
    <section className="py-24 bg-[#F9F9F9]">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-navy font-plus-jakarta">
            {joinOurTeam.title}
          </h2>
          <p className="text-text-secondary font-satoshi max-w-2xl mx-auto leading-relaxed">
            {joinOurTeam.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {joinOurTeam.jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobGrid;
