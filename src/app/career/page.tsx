"use client";

import React from "react";
import CareerHero from "@/components/career/CareerHero";
import JobGrid from "@/components/career/JobGrid";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/home/CTASection";
import careerData from "@/data/career.json";

export default function CareerPage() {
  const { faq, footerCTA } = careerData;

  return (
    <>
      <CareerHero />
      <JobGrid />
      <FAQSection faqData={faq} />
      <CTASection 
        title={footerCTA.title}
        description={footerCTA.description}
        buttonText={footerCTA.button}
        bgColor="bg-primary-blue"
      />
    </>
  );
}
