import React from "react";
import Image from "next/image";

const BranchHero = () => {
  return (
    <section className="relative h-[65vh] md:h-[90vh] w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/branch/branchhero.png"
          alt="Pharmacy Hero"
          fill
          className="object-cover"
          priority
        />
        <div 
          className="absolute inset-0 bg-black/40 " 
          style={{ background: "linear-gradient(rgba(18, 40, 76, 0.45) 0%, rgba(18, 40, 76, 0.75) 100%)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">

        <h1 className="text-4xl md:text-6xl font-semibold text-white mb-6 tracking-tight leading-tight">
          Find Your Nearest Pharmacy
        </h1>
        <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl">
          60+ outlets in 6 Emirates, bringing healthcare closer
        </p>
      </div>
    </section>
  );
};

export default BranchHero;
