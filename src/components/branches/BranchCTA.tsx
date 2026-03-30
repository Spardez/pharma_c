import React from "react";
import { ArrowRight } from "lucide-react";

const BranchCTA = () => {
  return (
    <section className="py-20 bg-white px-6">
      <div className="max-w-6xl mx-auto bg-primary-blue rounded-[32px] overflow-hidden relative p-12 md:p-20 text-center text-white shadow-2xl shadow-primary-blue/30">
        {/* Subtle Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
            Ready for a Healthier Tomorrow?
          </h2>
          <p className="text-white/85 text-lg font-medium mb-10 leading-relaxed">
            Join thousands of satisfied customers who trust Madon Pharmacy for their healthcare needs.
          </p>

          <button className="bg-[#12284C] text-white px-8 py-4 rounded-xl flex items-center justify-center gap-3 font-black text-sm uppercase tracking-wider hover:bg-[#0a1b3a] transition-all mx-auto shadow-lg">
            Find Branch
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BranchCTA;
