"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import data from "@/data/home.json";

interface Review {
  name: string;
  role: string;
  text: string;
  quote: string;
  image: string;
}

const Testimonials = () => {
  const { rating, count, reviews } = data.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#F8FAFC] py-24 px-6 md:px-12 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-[1240px] mx-auto text-center mb-16"
      >
        <h2 className="text-slate-900 text-4xl md:text-5xl font-semibold mb-6 font-plus-jakarta">
          Testimonials
        </h2>
        <p className="text-slate-600 text-[17px] leading-relaxed max-w-[600px] mx-auto font-satoshi">
          As the UAE&apos;s fastest-growing pharmacy chain, we offer more than just medicines.
        </p>
      </motion.div>

      <div className="relative max-w-[1000px] mx-auto group">
        {/* Carousel Container */}
        <div className="overflow-hidden">
          <motion.div 
            animate={{ x: `-${activeIndex * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex"
          >
            {reviews.map((testimonial: Review, index: number) => (
              <div key={index} className="w-full flex-shrink-0 px-4">
                <motion.div 
                  initial={{ opacity: 0.5, scale: 0.95 }}
                  animate={{ 
                    opacity: activeIndex === index ? 1 : 0.5,
                    scale: activeIndex === index ? 1 : 0.95
                  }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-[32px] p-10 md:p-16 shadow-[0_10px_50px_rgba(0,0,0,0.04)] border border-slate-50 flex flex-col items-center"
                >
                  
                  {/* Avatar */}
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-50 mb-8 shadow-sm">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1.5 justify-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="#1F2937" className="text-slate-900" />
                    ))}
                  </div>
                  
                  {/* Rating Value */}
                  <div className="text-[14px] font-bold text-slate-800 mb-6">
                    {rating} ({count})
                  </div>

                  {/* Name */}
                  <div className="text-slate-500 font-medium mb-2 text-lg">
                    {testimonial.name}
                  </div>

                  {/* Quote */}
                  <div className="text-slate-900 text-xl md:text-2xl font-bold mb-6 text-center leading-tight">
                    &quot;{testimonial.quote}&quot;
                  </div>

                  {/* Body Text */}
                  <p className="text-slate-600 text-center leading-[1.8] max-w-[680px] text-[17px]">
                    {testimonial.text}
                  </p>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mt-12">
          <button 
            onClick={handlePrev}
            className="w-14 h-14 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-300 transition-all shadow-sm"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={28} />
          </button>
          <button 
            onClick={handleNext}
            className="w-14 h-14 rounded-full bg-[#00A1E4] text-white flex items-center justify-center hover:bg-[#0088CC] transition-all shadow-md"
            aria-label="Next testimonial"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
