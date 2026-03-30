"use client";

import React from "react";
import { X, Download, Mail } from "lucide-react";

interface BmiReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BmiReportModal = ({ isOpen, onClose }: BmiReportModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-primary-navy/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-white rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-400 hover:text-primary-navy transition-colors bg-gray-50 rounded-full"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8 md:p-12 text-center">
          <div className="w-16 h-16 bg-primary-blue rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-primary-blue/20">
            <Download className="w-8 h-8" />
          </div>

          <h3 className="text-3xl font-bold text-primary-navy mb-4">
            Download Your Health Report
          </h3>
          <p className="text-text-secondary mb-10 leading-relaxed font-medium">
            Enter your email address below to instantly download your personalized health report.
          </p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-[#f8f9fa] border-none rounded-xl py-4 pl-12 pr-4 text-primary-navy placeholder:text-gray-400 focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-blue text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#208ee3] transition-all shadow-lg shadow-primary-blue/20"
            >
              <Download className="w-5 h-5" />
              Download Result PDF
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BmiReportModal;
