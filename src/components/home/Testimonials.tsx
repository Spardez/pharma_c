"use client";
import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star, Loader2 } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { getData } from "@/lib/api";
import data from "@/data/home.json";

interface Review {
  name: string;
  role: string;
  text: string;
  quote: string;
  image: string;
  rating: number;
}

const Testimonials = () => {
  const { rating: staticRating, count: staticCount } = data.testimonials;
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await getData("/testimonial/weblist");
        if (response.status) {
          const mappedReviews = response.data.map((t: any) => ({
            name: t.name,
            role: t.title,
            text: t.description,
            quote: t.title, // Using title for quote as well
            image: t.profileImage,
            rating: t.rating,
          }));
          setReviews(mappedReviews);
        }
      } catch (error) {
        console.error("Failed to fetch testimonials:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);
  const handlePrev = () => {
    if (reviews.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (reviews.length === 0) return;
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 bg-[#F8FAFC]">
        <Loader2 className="w-10 h-10 animate-spin text-primary-blue" />
      </div>
    );
  }

  if (reviews.length === 0) {
    return null; // Or show nothing if no testimonials
  }

  return (
    <section className="bg-[#F8FAFC] py-24 px-6 md:px-12 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-[1240px] mx-auto text-center mb-16"
      >
        <h2 className="text-black font-medium text-[32px] leading-[1.2] md:text-[36px] md:leading-[42px] lg:text-[40px] lg:leading-[48px] mb-6 font-plus-jakarta">
          Customer Testimonials
        </h2>
        <p className=" max-w-[600px] mx-auto font-satoshi font-normal text-[18px] leading-[1.6] md:text-[18px] md:leading-[26px] lg:text-[20px] lg:leading-[28px]">
          Hear from our community about the care and excellence they experience at Pharm C every day.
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
              <div key={index} className="w-full flex-shrink-0 md:px-4">
                <motion.div
                  initial={{ opacity: 0.5, scale: 0.95 }}
                  animate={{
                    opacity: activeIndex === index ? 1 : 0.5,
                    scale: activeIndex === index ? 1 : 0.95
                  }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl p-8 md:p-16 shadow-[0_10px_50px_rgba(0,0,0,0.04)] border border-slate-50 flex flex-col items-center"
                >

                  {/* Avatar */}
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-50 mb-8 shadow-sm relative">
                    <Image 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      fill
                      className="object-cover" 
                    />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1.5 justify-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="#1F2937" className={i < testimonial.rating ? "text-slate-900" : "text-slate-200"} />
                    ))}
                  </div>

                  {/* Rating Value */}
                  <div className="text-[14px] font-bold text-slate-800 mb-6">
                    {testimonial.rating}/5
                  </div>

                  {/* Name */}
                  <div className="text-black font-satoshi font-normal text-[18px] leading-[1.4] md:text-[18px] md:leading-[26px] lg:text-[20px] lg:leading-[28px] mb-2">
                    {testimonial.name}
                  </div>

                  {/* Quote */}
                  <div className="text-black font-satoshi font-bold text-[18px] leading-[1.4] md:text-[18px] md:leading-[26px] lg:text-[20px] lg:leading-[28px] mb-6 text-center ">
                    &quot;{testimonial.quote}&quot;
                  </div>

                  {/* Body Text */}
                  <p className="text-black text-center font-satoshi font-normal text-[18px] leading-[1.6] text-center md:text-[18px] md:leading-[26px] lg:text-[20px] lg:leading-[28px] max-w-[680px]">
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
