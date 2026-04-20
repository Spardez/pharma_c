import React from "react";
import TeamHero from "@/components/about/TeamHero";
import TeamGrid from "@/components/about/TeamGrid";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/common/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | Pharm C Pharmacy",
  description: "Meet the dedicated professionals and certified pharmacists behind Pharm C Pharmacy.",
};

const TeamPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <TeamHero />
      <TeamGrid />
      <FAQSection page="about" />
      <CTASection />
    </main>
  );
};

export default TeamPage;
