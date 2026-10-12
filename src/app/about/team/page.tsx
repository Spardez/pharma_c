import React from "react";
import TeamHero from "@/components/about/TeamHero";
import TeamGrid from "@/components/about/TeamGrid";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/common/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | Certified Pharmacists at Pharm C UAE",
  description:
    "Meet the certified pharmacists and healthcare experts behind Pharm C, delivering personalised pharmacy care to communities across the UAE.",
  keywords: ["Pharm C pharmacists", "pharmacist consultation UAE"],
  alternates: {
    canonical: "https://www.pharmc.ae/about/team",
  },
  openGraph: {
    title: "Our Team | Certified Pharmacists at Pharm C UAE",
    description:
      "Meet the certified pharmacists and healthcare experts behind Pharm C, delivering personalised pharmacy care to communities across the UAE.",
    url: "https://www.pharmc.ae/about/team",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Team | Certified Pharmacists at Pharm C UAE",
    description:
      "Meet the certified pharmacists and healthcare experts behind Pharm C, delivering personalised pharmacy care to communities across the UAE.",
  },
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
