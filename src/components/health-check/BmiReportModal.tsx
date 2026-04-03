"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, Download, Mail, Loader2, CheckCircle2 } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { postData } from "../../lib/api";
import { toast } from "sonner";

const COMPANY_LOGO_URL = "/logo/logowhite.png";

interface BmiReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  bmiData: {
    bmi: number;
    category: string;
    height: number;
    weight: number;
    name?: string;
  };
}

const BmiReportModal = ({ isOpen, onClose, bmiData }: BmiReportModalProps) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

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

  if (!isOpen || !mounted) return null;

  const generatePDF = async () => {
    const doc = new jsPDF();
    const primaryColor = "#0A2540";
    const accentColor = "#208ee3";

    // Header
    doc.setFillColor(primaryColor);
    doc.rect(0, 0, 210, 40, "F");
    
    doc.setTextColor("#ffffff");
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("Pharma-C Health Report", 20, 25);

    // Company Logo
    const logoImg = new Image();
    logoImg.src = COMPANY_LOGO_URL;
    await new Promise((resolve) => {
      logoImg.onload = resolve;
      logoImg.onerror = resolve; // Continue even if logo fails
    });

    if (logoImg.complete && logoImg.naturalWidth > 0) {
      try {
        doc.addImage(logoImg, "PNG", 160, 18, 35, 12);
      } catch (error) {
        console.error("Failed to add logo to PDF:", error);
      }
    }

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Personalized BMI Analysis", 20, 32);

    // Date
    doc.setTextColor(primaryColor);
    doc.setFontSize(10);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 160, 50);

    // User Info
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Patient Information", 20, 60);
    
    doc.setDrawColor(accentColor);
    doc.setLineWidth(0.5);
    doc.line(20, 62, 200, 62);

    const userInfo = [
      ["Name", bmiData.name || "N/A"],
      ["Email", email],
      ["Height", `${bmiData.height} cm`],
      ["Weight", `${bmiData.weight} kg`],
    ];

    autoTable(doc, {
      startY: 70,
      head: [["Metric", "Value"]],
      body: userInfo,
      theme: "striped",
      headStyles: { fillColor: primaryColor },
      margin: { left: 20, right: 20 },
    });

    // BMI Result
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("BMI Analysis", 20, finalY);
    doc.line(20, finalY + 2, 200, finalY + 2);

    doc.setFontSize(30);
    doc.setTextColor(accentColor);
    doc.text(bmiData.bmi.toString(), 20, finalY + 15);

    doc.setFontSize(14);
    doc.setTextColor(primaryColor);
    doc.text(bmiData.category, 60, finalY + 15);

    // Tips
    const tipsY = finalY + 35;
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Health Recommendations", 20, tipsY);
    doc.line(20, tipsY + 2, 200, tipsY + 2);

    const bmiRecommendations: Record<string, string[]> = {
      "Underweight": [
        "Focus on nutrient-dense, calorie-rich foods to reach a healthy weight.",
        "Eat smaller, more frequent meals throughout the day.",
        "Include healthy fats like avocados, nuts, and olive oil in your diet.",
        "Incorporate strength training to build muscle mass.",
        "Consult a nutritionist to create a healthy weight-gain plan."
      ],
      "Normal Weight": [
        "Maintain your current healthy eating habits with balanced meals.",
        "Continue regular physical activity - aim for at least 45 minutes of moderate exercise per week.",
        "Stay hydrated by drinking 8-10 glasses of water daily.",
        "Get 7-9 hours of quality sleep each night.",
        "Focus on stress management and mental well-being."
      ],
      "Overweight": [
        "Focus on portion control and reducing intake of processed sugars.",
        "Increase daily physical activity, including both cardio and strength training.",
        "Choose whole grains and high-fiber foods to stay full longer.",
        "Keep a food diary to track eating habits and identify patterns.",
        "Consult a healthcare professional to set realistic weight management goals."
      ],
      "Obese": [
        "Prioritize low-calorie, nutrient-dense foods like leafy greens and lean proteins.",
        "Start with low-impact exercises like walking or swimming to protect joints.",
        "Limit sugary drinks and high-calorie snacks significantly.",
        "Seek support from a healthcare professional or a registered dietitian.",
        "Monitor blood pressure and cholesterol levels regularly."
      ]
    };

    const recommendations = bmiRecommendations[bmiData.category] || bmiRecommendations["Normal Weight"];

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    recommendations.forEach((tip, index) => {
      // Split long lines if necessary, though these seem fine
      const splitTip = doc.splitTextToSize(tip, 170);
      doc.text("•", 25, tipsY + 12 + (index * 10));
      doc.text(splitTip, 30, tipsY + 12 + (index * 10));
    });

    // Footer
    const pageHeight = doc.internal.pageSize.height;
    doc.setFontSize(8);
    doc.setTextColor("#999999");
    doc.text("Disclaimer: This report is for informational purposes only and is not a substitute for professional medical advice.", 20, pageHeight - 15);
    doc.text("Generated by Pharma-C Health Check", 20, pageHeight - 10);

    doc.save(`${bmiData.name || "BMI"}_Report.pdf`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await postData("bmi/create", {
        ...bmiData,
        email,
      });

      await generatePDF();
      setSubmitted(true);
      toast.success("Report downloaded and saved successfully!");
      
      setTimeout(() => {
        onClose();
        setSubmitted(false);
        setEmail("");
      }, 3000);
    } catch (error: any) {
      console.error("BMI Report Error:", error);
      toast.error("Failed to process request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-primary-navy/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-lg bg-white rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-400 hover:text-primary-navy transition-colors bg-gray-50 rounded-full"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8 md:p-12 text-center">
          {!submitted ? (
            <>
              <div className="w-16 h-16 bg-primary-blue rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-primary-blue/20">
                <Download className="w-8 h-8" />
              </div>

              <h3 className="text-3xl font-bold text-primary-navy mb-4">
                Download Your Health Report
              </h3>
              <p className="text-text-secondary mb-10 leading-relaxed font-medium">
                Enter your email address below to instantly download your personalized health report.
              </p>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-[#f8f9fa] border-none rounded-xl py-4 pl-12 pr-4 text-primary-navy placeholder:text-gray-400 focus:ring-2 focus:ring-primary-blue transition-all"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary-blue text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#208ee3] transition-all shadow-lg shadow-primary-blue/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Download className="w-5 h-5" />
                  )}
                  {loading ? "Processing..." : "Download Result PDF"}
                </button>
              </form>
            </>
          ) : (
            <div className="py-8 animate-in fade-in duration-500">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-green-500/20">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-3xl font-bold text-primary-navy mb-4">
                Thank You!
              </h3>
              <p className="text-text-secondary leading-relaxed font-medium">
                Your report has been generated. The download should begin momentarily.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default BmiReportModal;
