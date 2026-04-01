"use client";

import React, { useState, useMemo } from "react";
import BranchFilter from "./BranchFilter";
import BranchCard from "./BranchCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Branch {
  id: string;
  Name: string;
  emirate: string;
  address: string;
  phones: string[];
  timings: string;
  image: string;
  whatsapp: string;
  mapIframe: string;
  mapUrl: string;
}

const BranchGrid = ({ 
  branches, 
  selectedBranchId, 
  onBranchSelect 
}: { 
  branches: Branch[]; 
  selectedBranchId: string | null;
  onBranchSelect: (id: string) => void;
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmirate, setSelectedEmirate] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredBranches = useMemo(() => {
    setCurrentPage(1); // Reset page on filter change
    return branches.filter((branch) => {
      const matchesSearch =
        (branch.Name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          branch.address?.toLowerCase().includes(searchQuery.toLowerCase())) ?? false;
      const matchesEmirate =
        selectedEmirate === "All" || branch.emirate === selectedEmirate;
      return matchesSearch && matchesEmirate;
    });
  }, [branches, searchQuery, selectedEmirate]);

  const totalPages = Math.ceil(filteredBranches.length / itemsPerPage);
  const currentBranches = filteredBranches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="bg-white pb-20 px-4 md:px-0">
      <BranchFilter
        onSearch={setSearchQuery}
        onFilter={setSelectedEmirate}
        selectedEmirate={selectedEmirate}
      />

      <div className="max-w-7xl mx-auto px-6">
        {currentBranches.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {currentBranches.map((branch) => (
                <BranchCard 
                  key={branch.id} 
                  branch={branch} 
                  isActive={selectedBranchId === branch.id}
                  onClick={() => onBranchSelect(branch.id)}
                />
              ))}
            </div>

            {/* Pagination / Navigation Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-6 mt-12">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                    currentPage === 1 
                      ? "border-gray-100 text-gray-300 cursor-not-allowed" 
                      : "border-gray-200 text-[#12284C] hover:text-white hover:bg-primary-blue active:scale-95"
                  }`}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
             

                <button 
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                    currentPage === totalPages 
                      ? "bg-gray-100 text-gray-300 cursor-not-allowed" 
                      : "bg--gray-200 text-[#12284C] hover:text-white hover:bg-primary-blue active:scale-95"
                  }`}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20 bg-[#f8fafc] rounded-2xl border border-dashed border-gray-200">
            <p className="text-text-secondary font-semibold text-lg">
              No branches found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BranchGrid;
