"use client";

import React, { useState } from "react";
import { Calculator, Heart, User, ArrowUp, Weight, ArrowRight, Download, Smile, Info } from "lucide-react";
import BmiReportModal from "./BmiReportModal";
import { motion, AnimatePresence } from "framer-motion";


const BmiCalculator = () => {
  const [name, setName] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState<"male" | "female" | null>(null);
  const [result, setResult] = useState<{
    bmi: number;
    category: string;
    color: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const calculateBMI = () => {
    if (!height || !weight) return;

    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    const bmiValue = parseFloat((w / (h * h)).toFixed(1));

    let category = "";
    let color = "";

    if (bmiValue < 18.5) {
      category = "Underweight";
      color = "text-blue-500";
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      category = "Normal Weight";
      color = "text-green-500";
    } else if (bmiValue >= 25 && bmiValue < 30) {
      category = "Overweight";
      color = "text-orange-500";
    } else {
      category = "Obese";
      color = "text-red-500";
    }

    setResult({ bmi: bmiValue, category, color });
  };

  const bmiRecommendations = {
    "Underweight": [
      "Focus on nutrient-dense, calorie-rich foods to reach a healthy weight.",
      "Eat smaller, more frequent meals throughout the day.",
      "Include healthy fats like avocados, nuts, and olive oil in your diet.",
      "Incorporate strength training to build muscle mass.",
      "Consult a nutritionist to create a healthy weight-gain plan."
    ],
    "Normal Weight": [
      "Maintain your current healthy eating habits with balanced meals.",
      "Continue regular physical activity - aim for at least 150 minutes of moderate exercise per week.",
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

  const resetCalculator = () => {
    setName("");
    setHeight("");
    setWeight("");
    setGender(null);
    setResult(null);
  };

  return (
    <section className="py-16 md:py-24 bg-white px-4 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center mb-12"
      >
        <h2 className="font-plus-jakarta font-medium text-[32px] leading-[38px] sm:text-[36px] sm:leading-[44px] md:text-[38px] md:leading-[46px] lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-black mb-4">
          Free BMI Calculator – Check Your Body Mass Index
        </h2>
        <p className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-center">
          Calculate your BMI instantly and get personalized health insights based on your height and weight.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden"
      >
        <div className="p-8 md:p-12">
          {/* Header */}
          <div className="flex items-center gap-4 mb-10">
            <div className="w-14 h-14 bg-primary-blue rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-blue/20">
              <Calculator className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary-blue">BMI Calculator</h3>
              <p className="text-text-secondary flex items-center gap-1.5 text-sm font-medium">
                <Heart className="w-4 h-4 text-primary-blue" />
                Track your health metrics
              </p>
            </div>
          </div>          <div className="space-y-6">
            {/* Name */}
            <div className="space-y-2 text-left">
              <label className="flex items-center gap-2 text-sm font-bold text-primary-navy px-1">
                <User className="w-4 h-4 text-primary-blue" />
                Name (Optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your Name"
                className="w-full bg-[#f8f9fa] border-none rounded-xl p-4 text-primary-navy placeholder:text-gray-400 focus:ring-2 focus:ring-primary-blue transition-all"
              />
            </div>

            <div className="space-y-6">
              {/* Height */}
              <div className="space-y-2 text-left">
                <label className="flex items-center gap-2 text-sm font-bold text-primary-navy px-1">
                  <ArrowUp className="w-4 h-4 text-primary-blue" />
                  Height (cm)
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Enter height"
                  className="w-full bg-[#f8f9fa] border-none rounded-xl p-4 text-primary-navy placeholder:text-gray-400 focus:ring-2 focus:ring-primary-blue transition-all"
                />
              </div>

              {/* Weight */}
              <div className="space-y-2 text-left">
                <label className="flex items-center gap-2 text-sm font-bold text-primary-navy px-1">
                  <Weight className="w-4 h-4 text-primary-blue" />
                  Weight (kg)
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Enter weight"
                  className="w-full bg-[#f8f9fa] border-none rounded-xl p-4 text-primary-navy placeholder:text-gray-400 focus:ring-2 focus:ring-primary-blue transition-all"
                />
              </div>
            </div>

            {/* Gender */}
            <div className="space-y-4 text-left">
              <label className="text-sm font-bold text-primary-navy px-1">Gender</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setGender("male")}
                  className={`py-4 rounded-xl font-bold transition-all ${
                    gender === "male"
                      ? "bg-primary-blue text-white shadow-lg shadow-primary-blue/30"
                      : "bg-white border-2 border-primary-blue/20 text-primary-blue hover:bg-primary-blue/5"
                  }`}
                >
                  Male
                </button>
                <button
                  onClick={() => setGender("female")}
                  className={`py-4 rounded-xl font-bold transition-all ${
                    gender === "female"
                      ? "bg-primary-blue text-white shadow-lg shadow-primary-blue/30"
                      : "bg-white border-2 border-primary-blue/20 text-primary-blue hover:bg-primary-blue/5"
                  }`}
                >
                  Female
                </button>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4 flex justify-center">
              <button
                onClick={calculateBMI}
                disabled={!height || !weight}
                className="bg-primary-navy text-white py-4 px-8 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#1a2b4d] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed group shadow-xl shadow-primary-navy/20"
              >
                <Calculator className="w-5 h-5" />
                Calculate BMI
                <div className="bg-primary-blue rounded-full p-1 ml-1">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {result && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-12 pt-12 border-t border-gray-100 space-y-12"
              >
                {/* BMI Result Display */}
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-primary-blue/10 rounded-full mb-2">
                    <Smile className="w-16 h-16 text-primary-blue" />
                  </div>
                  <div className="text-6xl md:text-7xl font-semibold text-primary-navy">{result.bmi}</div>
                  <div className={`text-2xl md:text-3xl font-bold ${result.color}`}>{result.category}</div>
                  <p className="max-w-md mx-auto text-text-secondary leading-relaxed pt-2 font-medium">
                    {result.category === "Normal Weight" 
                      ? "Great job! You are in a healthy weight range. Keep maintaining your healthy lifestyle."
                      : result.category === "Underweight"
                      ? "Your BMI suggests you are underweight. It's important to reach a healthy weight for your overall well-being."
                      : result.category === "Overweight"
                      ? "Your BMI is in the overweight range. Adopting healthy lifestyle changes can help manage your weight."
                      : "Your BMI is in the obese range. We recommend consulting a healthcare professional for personalized weight management advice."}
                  </p>
                  
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="mt-4 bg-primary-blue text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 mx-auto hover:bg-[#208ee3] transition-all shadow-lg shadow-primary-blue/20 active:scale-95"
                  >
                    <Download className="w-5 h-5" />
                    Download Result PDF
                  </button>
                </div>

                {/* Health Insights */}
                <div className="bg-[#f8f9fa] rounded-[24px] p-8 md:p-10 text-left border border-gray-100">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-8 bg-primary-blue/20 rounded-lg flex items-center justify-center">
                      <Info className="w-5 h-5 text-primary-blue" />
                    </div>
                    <h4 className="text-xl font-bold text-primary-navy">Health Insights & Recommendations for {result.category}</h4>
                  </div>
                  
                  <ul className="space-y-5">
                    {bmiRecommendations[result.category as keyof typeof bmiRecommendations].map((tip, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="w-1.5 h-1.5 bg-primary-blue rounded-full mt-2.5 flex-shrink-0" />
                        <p className="text-black font-medium leading-relaxed">{tip}</p>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <BmiReportModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        bmiData={{
          bmi: result?.bmi || 0,
          category: result?.category || "",
          height: parseFloat(height),
          weight: parseFloat(weight),
          name: name
        }}
      />
    </section>
  );
};

export default BmiCalculator;
