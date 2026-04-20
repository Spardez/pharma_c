"use client";

import React, { useEffect, useState } from "react";
import BranchHero from "@/components/branches/BranchHero";
import BranchGrid from "@/components/branches/BranchGrid";
import BranchMapSection from "@/components/branches/BranchMapSection";
import CTASection from "@/components/common/CTASection";
import { getData } from "@/lib/api";
import { Loader2 } from "lucide-react";

const BranchesClient = () => {
  const [branches, setBranches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await getData("/branch/weblist");
        if (response.status) {
          setBranches(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch branches:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBranches();
  }, []);

  const handleBranchSelect = (id: string, scroll: boolean = false) => {
    setSelectedBranchId(id);
    if (scroll) {
      const mapSection = document.getElementById("branch-map-section");
      if (mapSection) {
        mapSection.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary-blue" />
      </div>
    );
  }

  return (
    <main className="">
      {/* 1. Hero Section */}
      <BranchHero />

      {/* 2. Map Section with Search & List */}
      <div id="branch-map-section">
        <BranchMapSection 
          branches={branches} 
          selectedBranchId={selectedBranchId}
          onBranchSelect={(id) => handleBranchSelect(id, false)}
        />
      </div>

      {/* 3. Filtering and Grid Section */}
      <BranchGrid 
        branches={branches} 
        selectedBranchId={selectedBranchId}
        onBranchSelect={(id) => handleBranchSelect(id, true)}
      />

      {/* 4. CTA Section */}
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharm C Pharmacy for their healthcare needs."
        buttonText="Contact Us"
        buttonLink="/contact"
      />
    </main>
  );
};

export default BranchesClient;
