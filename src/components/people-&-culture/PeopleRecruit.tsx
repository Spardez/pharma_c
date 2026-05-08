"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import peopleData from "@/data/people&culture.json";
import { Upload, ArrowRight, Loader2 } from "lucide-react";
import "../../app/globals.css";
import { uploadFile, postData } from "@/lib/api";
import { toast } from "sonner";

export const PeopleRecruit = () => {
  const { recruit } = peopleData;
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resumeData, setResumeData] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Check if it's a PDF
    if (selectedFile.type !== "application/pdf" && !selectedFile.name.toLowerCase().endsWith(".pdf")) {
      toast.error("Only PDF files are supported");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error("File size too large (max 10MB)");
      return;
    }

    setFile(selectedFile);
    setIsUploading(true);
    const toastId = toast.loading("Uploading resume...");

    try {
      const formDataUpload = new FormData();
      formDataUpload.append("file", selectedFile);
      
      const response = await uploadFile("/file/upload", formDataUpload);
      if (response.success) {
        setResumeData(response);
        toast.success("Resume uploaded successfully!", { id: toastId });
      } else {
        throw new Error(response.error || "Upload failed");
      }
    } catch (error: any) {
      console.error("Upload error:", error);
      toast.error(error.message || "Failed to upload resume", { id: toastId });
      setFile(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!resumeData) {
      toast.error("Please upload your resume first before submitting.");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Submitting application...");

    try {
      const payload = {
        resume: resumeData,
        uploadedData: {
          submittedAt: new Date().toISOString(),
          source: "PeopleRecruit Page"
        }
      };

      const response = await postData("/application/create", payload);
      if (response.status) {
        toast.success("Application submitted successfully!", { id: toastId });
        setFile(null);
        setResumeData(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      } else {
        throw new Error(response.message || "Submission failed");
      }
    } catch (error: any) {
      console.error("Submission error:", error);
      toast.error(error.message || "Failed to submit application", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
    <section className="mx-auto my-16 md:my-24 w-full max-w-7xl px-4 md:px-6">
      <div className="overflow-hidden rounded-2xl">
        <div className="flex flex-col lg:flex-row min-h-[500px]">
          {/* Left Side: Image Container */}
          <div className="w-full lg:w-[45%] h-[300px] sm:h-[400px] lg:h-auto">
            <img
              src={recruit.backgroundImage}
              alt="recruiter"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Side: Content Area */}
          <div className="flex w-full flex-col justify-center bg-[#0F2343] p-8 md:p-12 lg:p-12 text-white lg:w-[55%]">
            <h2 className="mb-4 md:mb-6 font-font-plus-jakarta text-[22px] sm:text-[25px] md:text-[28px] font-medium leading-[30px] sm:leading-[33px] md:leading-[36px] lg:max-w-md">
              {recruit.title}
            </h2>

            <p className="mb-6 md:mb-8 font-satoshi text-[16px] leading-[24px] sm:text-[17px] sm:leading-[26px] md:text-[18px] md:leading-[28px] font-normal tracking-normal text-white/90 lg:max-w-xl">
              {recruit.description}
            </p>

            <p className="mb-8 font-satoshi text-[16px] leading-[24px] sm:text-[17px] sm:leading-[26px] md:text-[18px] md:leading-[28px] font-normal text-white/80 md:whitespace-nowrap">
              Interested in joining our team? Send your resume to{" "}
              <Link
                href="mailto:careers@pharmc.ae"
                className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-all hover:text-blue-300"
              >
                careers@pharmc.ae
              </Link>
            </p>

            {/* Form Area */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Custom File Upload Style */}
              <div 
                className={`relative w-full flex flex-1 items-center justify-between rounded-xl px-5 py-3.5 transition-all 
                  ${resumeData ? 'bg-emerald-50 text-emerald-700' : 'bg-[#F7F6F6] text-[#475467]/60 hover:bg-white'}
                `}
                onClick={() => !isUploading && !isSubmitting && fileInputRef.current?.click()}
              >
                <span className="text-[15px] font-satoshi truncate max-w-[200px]">
                  {isUploading ? "Uploading..." : file ? file.name : "Upload your Resume"}
                </span>
                {isUploading ? (
                  <Loader2 size={20} className="animate-spin text-[#00A1E4]" />
                ) : (
                  <Upload size={20} className={resumeData ? "text-emerald-500" : "text-[#00A1E4]"} />
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf"
                  className="hidden"
                  disabled={isUploading || isSubmitting}
                />
              </div>

              {/* Submit Button */}
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting || isUploading}
                className={`flex w-fit self-center sm:self-auto items-center justify-center gap-4 rounded-xl px-8 py-3.5 text-[15px] font-bold transition-all active:scale-95 shadow-sm bg-white text-[#0F2343] hover:bg-[#F7F6F6]
                  ${(isSubmitting || isUploading) ? 'opacity-70 cursor-not-allowed' : ''}
                `}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
                {isSubmitting ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00A1E4]">
                    <ArrowRight size={14} className="text-white" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center pt-10 md:pt-14 max-w-6xl mx-auto">
        <h3 className="text-[20px] leading-[28px] sm:text-[24px] sm:leading-[32px] md:text-[28px] md:leading-[36px] font-bold font-satoshi text-black/90">
          {recruit.para}
        </h3>
      </div>
    </section>
    </>
  );
};
