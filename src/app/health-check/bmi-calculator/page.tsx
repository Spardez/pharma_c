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
        description="Lorem ipsum dolor sit amet consectetur. Et ut faucibus massa tristique nam pellentesque. Condi."
        backgroundImage="/banner1.png"
      />
      
      <BmiCalculator />
      
      <BmiInfo />
      
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Madon Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </main>
  );
};

export default BmiCalculatorPage;
