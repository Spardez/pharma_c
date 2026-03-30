import React from "react";
import BranchHero from "@/components/branches/BranchHero";
import BranchGrid from "@/components/branches/BranchGrid";
import BranchMapSection from "@/components/branches/BranchMapSection";
import BranchCTA from "@/components/branches/BranchCTA";
import branchesData from "@/data/branches.json";

export const metadata = {
  title: "Our Branches | Pharma-C",
  description: "Find your nearest Pharma-C pharmacy. With 60+ outlets across the UAE, we bring healthcare closer to you.",
};

const BranchesPage = () => {
  return (
    <main className="">
      {/* 1. Hero Section */}
      <BranchHero />

      {/* 2. Map Section with Search & List */}
      <BranchMapSection branches={branchesData} />

      {/* 3. Filtering and Grid Section */}
      <BranchGrid branches={branchesData} />

      {/* 4. CTA Section */}
      <BranchCTA />
    </main>
  );
};

export default BranchesPage;
