"use client";

import React, { useEffect, useState } from "react";
import careerData from "@/data/career.json";
import JobCard from "./JobCard";
import { getData } from "@/lib/api";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    },
  };

  return (
    <section className="py-24 bg-[#F9F9F9]">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-navy font-plus-jakarta">
            {joinOurTeam.title}
          </h2>
          <p className="text-text-secondary font-satoshi max-w-2xl mx-auto leading-relaxed">
            {joinOurTeam.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {loading ? (
            <div className="col-span-full flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary-blue" />
            </div>
          ) : jobs.length > 0 ? (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
            >
              {jobs.map((job) => (
                <motion.div variants={itemVariants} key={job.id}>
                  <JobCard job={job} />
                </motion.div>
              ))}
            </motion.div>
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
