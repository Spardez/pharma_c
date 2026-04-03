"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Loader2 } from "lucide-react";
import { getData, postData, uploadFile } from "@/lib/api";
import { toast } from "sonner";

interface ApplyNowModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedJobId: string | number;
}

interface CareerDropdownItem {
  id: string;
  title: string;
}

export default function ApplyNowModal({ isOpen, onClose, selectedJobId }: ApplyNowModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    place: "",
    jobOpening: "",
    experience: "",
    additionalInfo: ""
  });

  const [careers, setCareers] = useState<CareerDropdownItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resumeData, setResumeData] = useState<any>(null);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: "" });
  const [mounted, setMounted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const initModal = async () => {
      if (isOpen) {
        await fetchCareers();
        setFormData(prev => ({ ...prev, jobOpening: selectedJobId.toString() }));
        setStatus({ type: null, message: "" });
      }
    };
    initModal();
  }, [isOpen, selectedJobId]);

  const fetchCareers = async () => {
    try {
      const response = await getData("/career/dropdown");
      if (response.status) {
        setCareers(response.data);
        return response.data;
      }
    } catch (error) {
      console.error("Failed to fetch careers:", error);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check if it's a PDF
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      toast.error("only pdf and document type is supported");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size too large (max 10MB)");
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading("Uploading resume...");

    try {
      const formDataUpload = new FormData();
      formDataUpload.append("file", file);
      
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
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.jobOpening || !resumeData) {
      toast.error("Please fill in all required fields and upload your resume.");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Submitting application...");

    try {
      const payload = {
        careerId: formData.jobOpening,
        Name: formData.name,
        email: formData.email,
        phone: formData.phone,
        place: formData.place,
        experience: formData.experience ? parseInt(formData.experience) : undefined,
        message: formData.additionalInfo,
        resume: resumeData
      };

      const response = await postData("/application/create", payload);
      if (response.status) {
        toast.success("Application submitted successfully!", { id: toastId });
        onClose();
        resetForm();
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

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      place: "",
      jobOpening: "",
      experience: "",
      additionalInfo: ""
    });
    setResumeData(null);
    setStatus({ type: null, message: "" });
  };

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-3xl max-h-[85vh] sm:max-h-[75vh] flex flex-col shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed Height */}
        <div className="relative px-5 py-4 sm:px-8 sm:py-6 flex items-center justify-between border-b border-gray-100 bg-white shrink-0 z-20">
          <h2 className="text-xl sm:text-2xl font-bold text-primary-navy font-plus-jakarta tracking-tight">Apply Now</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600 focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-5 sm:space-y-6 custom-scrollbar flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
              <input 
                type="text" 
                placeholder="Name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/10 outline-none transition-all font-satoshi text-sm sm:text-base placeholder:text-gray-400 bg-slate-50/50"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="Email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/10 outline-none transition-all font-satoshi text-sm sm:text-base placeholder:text-gray-400 bg-slate-50/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Phone Number</label>
              <input 
                type="tel" 
                placeholder="Phone" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/10 outline-none transition-all font-satoshi text-sm sm:text-base placeholder:text-gray-400 bg-slate-50/50"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Place / City</label>
              <input 
                type="text" 
                placeholder="Place" 
                value={formData.place}
                onChange={(e) => setFormData({...formData, place: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/10 outline-none transition-all font-satoshi text-sm sm:text-base placeholder:text-gray-400 bg-slate-50/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Position</label>
              <div className="relative group">
                <select 
                  value={formData.jobOpening}
                  onChange={(e) => setFormData({...formData, jobOpening: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/10 outline-none transition-all font-satoshi text-sm sm:text-base appearance-none bg-slate-50/50 text-slate-700"
                >
                  <option value="" disabled>Select a position</option>
                  {careers.map((career) => (
                    <option key={career.id} value={career.id}>
                      {career.title}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 group-hover:text-primary-blue transition-colors">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Years of Experience</label>
              <input 
                type="text" 
                placeholder="Experience" 
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/10 outline-none transition-all font-satoshi text-sm sm:text-base placeholder:text-gray-400 bg-slate-50/50"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Additional Information</label>
            <textarea 
              placeholder="Message" 
              rows={4}
              value={formData.additionalInfo}
              onChange={(e) => setFormData({...formData, additionalInfo: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/10 outline-none transition-all font-satoshi text-sm sm:text-base placeholder:text-gray-400 resize-none bg-slate-50/50"
            ></textarea>
          </div>

          <input 
            type="file" 
            ref={fileInputRef}
            className="hidden"
            accept=".pdf"
            onChange={handleFileChange}
          />
          
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className={`w-full py-3.5 sm:py-4 rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-2 
              ${resumeData ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-gray-200 bg-slate-50 text-slate-600 hover:border-primary-blue hover:bg-slate-100'}
              ${isUploading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {isUploading ? (
              <Loader2 className="w-5 h-5 animate-spin text-primary-blue" />
            ) : resumeData ? (
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold truncate max-w-[200px]">{resumeData.name}</span>
                <span className="text-[10px] bg-emerald-200 px-2 py-0.5 rounded-full whitespace-nowrap">Uploaded</span>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <span className="text-sm font-bold">Upload Resume</span>
                <span className="text-[10px] opacity-60">Only PDF up to 10MB</span>
              </div>
            )}
          </button>
        </div>

        {/* Footer - Fixed Height */}
        <div className="px-5 py-4 sm:px-8 sm:py-6 border-t border-gray-100 bg-slate-50/50 shrink-0">
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting || isUploading}
            className={`w-full py-3.5 sm:py-4 rounded-xl text-white font-bold font-plus-jakarta transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl active:scale-[0.98]
              ${isSubmitting || isUploading ? 'bg-slate-400 cursor-not-allowed' : 'bg-primary-navy hover:bg-primary-navy/90 shadow-primary-navy/20'}
            `}
          >
            {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
