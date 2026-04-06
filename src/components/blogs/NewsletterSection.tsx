"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Send, Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { postData } from "@/lib/api";
import blogsData from "@/data/blogs.json";

interface NewsletterSectionProps {
  title?: string;
  description?: string;
  bgColor?: string;
  buttonText?: string;
}

const NewsletterSection = ({ 
  title, 
  description,
  bgColor = "bg-primary-blue",
  buttonText
}: NewsletterSectionProps) => {
  const { newsletter } = blogsData;
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);

    try {
      const response = await postData("/newsletter/subscribe", { email });
      if (response.status) {
        toast.success(response.message || "Thank you for subscribing!");
        setEmail("");
      } else {
        toast.error(response.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to subscribe. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`relative ${bgColor} rounded-3xl md:rounded-[40px] overflow-hidden flex flex-col lg:flex-row min-h-fit md:min-h-[450px] shadow-2xl shadow-primary-navy/20`}
        >
          {/* Left Side: Image */}
          <div className="lg:w-1/2 relative min-h-[250px] sm:min-h-[300px] lg:min-h-[450px]">
            <Image
              src={newsletter.newsletterImage || "/homebranch.webp"}
              alt="Newsletter Storefront"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Side: Content */}
          <div className="lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center space-y-4">
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-white font-plus-jakarta font-bold text-[28px] leading-[34px] sm:text-[32px] sm:leading-[40px] md:text-[36px] md:leading-[44px] lg:text-[42px] lg:leading-[52px] tracking-tight">
                {title || newsletter.title}
              </h2>
              <p className="text-white/80 font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[19px] md:leading-[28px] tracking-normal max-w-xl mx-auto lg:mx-0">
                {description || newsletter.description}
              </p>
            </div>

            {/* Newsletter Form */}
            <div className="relative mt-4 max-w-md w-full mx-auto lg:mx-0">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div className="relative flex-grow">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={newsletter.placeholder}
                    required
                    className="w-full bg-white/10 border-2 border-white/20 text-white placeholder:text-white/50 text-base rounded-2xl focus:ring-primary-blue focus:border-primary-blue block p-4 outline-none transition-all font-satoshi backdrop-blur-sm"
                  />
                </div>
                <div className="pt-2 md:pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 bg-white text-primary-navy px-6 py-3 rounded-xl font-bold font-plus-jakarta hover:bg-opacity-90 transition group text-sm md:text-base"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        {buttonText || newsletter.buttonText}
                        <div className="w-6 h-6 md:w-8 md:h-8 bg-primary-blue rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                          <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
                        </div>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;