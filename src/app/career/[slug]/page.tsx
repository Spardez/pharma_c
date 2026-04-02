"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Phone, PhoneCall, Briefcase, CheckCircle2, Loader2 } from "lucide-react";
import { getData } from "@/lib/api";
import { notFound } from "next/navigation";
import ApplyJobClient from "./ApplyJobClient";

export default function JobDetail({ params }: { params: Promise<{ slug: string }> }) {
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const resolvedParams = await params;
        const response = await getData(`/career/web/${resolvedParams.slug}`);
        if (response.status && response.data) {
          setJob(response.data);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to fetch job:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary-blue" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
        <h1 className="text-3xl font-bold text-primary-navy">Job Not Found</h1>
        <p className="text-text-secondary">This position may no longer be available or the link is incorrect.</p>
        <Link href="/career" className="inline-flex items-center gap-2 mt-4 text-primary-blue font-semibold hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Careers
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <Link href="/career" className="inline-flex items-center text-sm font-medium text-[#64748B] hover:text-primary-blue transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Careers
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <article className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-blue-50 text-primary-blue rounded-full text-xs font-bold font-satoshi">{job.type}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-[#0F172A] font-plus-jakarta mb-6 leading-tight">
                  {job.title}
                </h1>
                <p className="text-text-secondary text-lg font-satoshi leading-relaxed">
                  {job.description}
                </p>
              </div>

              {job.requirements && job.requirements.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-primary-navy font-plus-jakarta mb-6">Requirements</h2>
                  <ul className="space-y-4">
                    {job.requirements.map((req: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-text-secondary font-satoshi">
                        <div className="w-2 h-2 rounded-full bg-primary-blue mt-2 shrink-0"></div>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold text-primary-navy font-plus-jakarta mb-6">Job Overview</h3>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary-blue" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary-navy font-plus-jakarta">Location</p>
                    <p className="text-sm text-text-secondary font-satoshi mt-1">{job.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5 text-primary-blue" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary-navy font-plus-jakarta">Job Nature</p>
                    <p className="text-sm text-text-secondary font-satoshi mt-1">{job.type}</p>
                  </div>
                </div>

                {(job.phone) && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary-navy font-plus-jakarta">Contact Phone</p>
                      <p className="text-sm text-text-secondary font-satoshi mt-1">{job.phone}</p>
                    </div>
                  </div>
                )}

                {(job.fax) && (
                   <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                       <PhoneCall className="w-5 h-5 text-primary-blue" />
                     </div>
                     <div>
                       <p className="text-sm font-bold text-primary-navy font-plus-jakarta">LandLine</p>
                       <p className="text-sm text-text-secondary font-satoshi mt-1">{job.fax}</p>
                     </div>
                   </div>
                )}
              </div>

              <div className="flex justify-center flex-col gap-4">
                <ApplyJobClient jobId={job.id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
