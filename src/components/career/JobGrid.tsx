"use client";

import React, { useEffect, useState } from "react";
import careerData from "@/data/career.json";
import JobCard from "./JobCard";
import { getData } from "@/lib/api";
import { Loader2 } from "lucide-react";

const JobGrid = () => {
  const { joinOurTeam } = careerData;
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await getData("/career/weblist");
        if (response.status) {
          setJobs(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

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
          {loading ? (
            <div className="col-span-full flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary-blue" />
            </div>
          ) : jobs.length > 0 ? (
            jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
              <p className="text-text-secondary font-semibold text-lg">No job openings found at the moment.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default JobGrid;
