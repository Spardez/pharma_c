"use client";

import React from "react";
import { Info, Calculator, Table } from "lucide-react";

const BmiInfo = () => {
  const bmiRanges = [
    { range: "Below 18.5", category: "Underweight", risk: "Malnutrition, osteoporosis", color: "text-[#3B82F6]" },
    { range: "18.5 - 24.9", category: "Normal Weight", risk: "Low risk", color: "text-[#10B981]" },
    { range: "25.0 - 29.9", category: "Overweight", risk: "Enhanced risk", color: "text-[#F59E0B]" },
    { range: "30.0 and above", category: "Obese", risk: "High risk", color: "text-[#EF4444]" },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#fcfcfc] px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* What is BMI */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-primary-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-blue/20">
              <Info className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-primary-blue">What is BMI?</h3>
          </div>
          <div className="space-y-6 text-text-secondary leading-relaxed font-medium">
            <p>
              BMI (Body Mass Index) is a numerical value derived from an individual's height and weight. It is widely used as a screening tool to categorize individuals into different weight categories, which can indicate potential health risks.
            </p>
            <p>
              While BMI is a useful indicator for most people, it's important to note that it doesn't directly measure body fat. Factors like muscle mass, bone density, and overall body composition should also be considered when evaluating health status.
            </p>
          </div>
        </div>

        {/* How to Calculate */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-primary-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-blue/20">
              <Calculator className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-primary-blue">How to Calculate BMI?</h3>
          </div>
          <div className="space-y-8">
            <p className="text-text-secondary font-medium">Calculating BMI is straightforward. The formula is:</p>
            
            <div className="bg-[#f8f9fa] rounded-2xl p-6 text-start">
              <div className="text-xl md:text-2xl font-bold text-primary-navy">
                BMI = Weight (kg) ÷ Height² (m²)
              </div>
            </div>

            <p className="text-text-secondary font-medium">For example, if you weigh 70 kg and your height is 170 cm (1.7 m), your BMI would be:</p>
            
            <div className="bg-[#f8f9fa] rounded-2xl p-6 text-start space-y-4">
              <div className="text-xl font-bold text-primary-navy">
                70 ÷ (1.7 × 1.7) = 70 ÷ 2.89 = 24.2
              </div>
            </div>

            <p className="text-text-secondary font-medium">
              Our calculator does this automatically for you - just enter your height in centimeters and weight in kilograms, and we'll provide your BMI along with its category and health insights.
            </p>
          </div>
        </div>

        {/* BMI Chart */}
        <div className="bg-white rounded-2xl p-4 md:p-12 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-primary-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-blue/20">
              <Table className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-primary-blue">Standard BMI Chart</h3>
          </div>
          
          <div className="overflow-x-auto rounded-2xl border border-gray-100">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#f8f9fa] border-b border-gray-100">
                  <th className="px-4 py-4 font-bold text-primary-blue">BMI Range</th>
                  <th className="px-4 py-4 font-bold text-primary-blue">Category</th>
                  <th className="px-4 py-4 font-bold text-primary-blue">Health Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bmiRanges.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-5 font-semibold text-primary-navy">{item.range}</td>
                    <td className={`px-3 py-5 font-bold ${item.color}`}>{item.category}</td>
                    <td className="px-3 py-5 font-medium text-text-secondary">{item.risk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-8 text-sm text-text-secondary italic font-medium leading-relaxed">
            Note: BMI categories may vary slightly based on age, gender, and ethnicity. Always consult with a healthcare professional for personalized health advice.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BmiInfo;
