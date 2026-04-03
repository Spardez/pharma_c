"use client";

import React from "react";
import BmiHero from "@/components/health-check/BmiHero";
import BmiCalculator from "@/components/health-check/BmiCalculator";
import BmiInfo from "@/components/health-check/BmiInfo";
import CTASection from "@/components/common/CTASection";

const BmiCalculatorPage = () => {
  return (
    <main className="min-h-screen">
      <BmiHero
        title="Check Your Body Mass Index"
        description="Understand your healthy weight range instantly. Use our simple tool for an immediate analysis based on your height and weight."
        backgroundImage="/banner1.png"
      />
      
      <BmiCalculator />
      
      <BmiInfo />
      
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharm C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </main>
  );
};

export default BmiCalculatorPage;
