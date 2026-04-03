"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, Send, Loader2 } from "lucide-react";
import contactData from "@/data/contact.json";
import { getData } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  id: string | number;
  question: string;
  answer: string;
}

interface FAQData {
  title: string;
  description: string;
  button: string;
  questions?: FAQItem[];
}

interface FAQSectionProps {
  faqData?: FAQData;
  page?: "blog" | "contact" | "career" | "about";
}

const FAQSection: React.FC<FAQSectionProps> = ({ faqData, page: pageCategory = "contact" }) => {
  const data = (faqData || contactData.faq) as FAQData;
  const [openId, setOpenId] = useState<string | number | null>(null);
  const [questions, setQuestions] = useState<FAQItem[]>(data?.questions || []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const response = await getData(`/faq/weblist?category=${pageCategory}`);
        if (response.status && response.data.length > 0) {
          setQuestions(response.data);
          setOpenId(response.data[0].id);
        }
      } catch (error) {
        console.error("Failed to fetch FAQs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, [pageCategory]);


  const toggle = (id: string | number) => {
    setOpenId(openId === id ? null : id);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    },
  };

  if (!loading && questions.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Side: Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6 md:space-y-8 text-center lg:text-left"
          >
            <h2 className="font-plus-jakarta font-medium text-[36px] leading-[44px] text-black  max-w-md mx-auto lg:mx-0">
              {data.title}
            </h2>
            <p className="text-black font-satoshi font-normal text-[18px] leading-[1.6] text-black max-w-md mx-auto lg:mx-0">
              {data.description}
            </p>
            {/* <div className="pt-2 md:pt-4">
              <button className="inline-flex items-center gap-3 bg-primary-navy text-white px-8 py-4 rounded-xl font-bold font-plus-jakarta hover:bg-opacity-90 transition group shadow-lg">
                {data.button}
                <div className="w-6 h-6 bg-primary-blue rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <Send className="w-3 h-3 text-white" />
                </div>
              </button>
            </div> */}
          </motion.div>
  
          {/* Right Side: Accordion */}
          <div className="space-y-4">
          {loading ? (
            <div className="flex justify-center items-center py-10">
              <Loader2 className="w-8 h-8 animate-spin text-primary-blue" />
            </div>
          ) : questions.length > 0 ? (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-2"
            >
              {questions.map((item) => (
                <motion.div 
                  key={item.id} 
                  variants={itemVariants}
                  className="border-b border-gray-100 last:border-0"
                >
                  <button 
                    onClick={() => toggle(item.id)}
                    className="w-full py-5 md:py-6 flex items-center justify-between text-left hover:bg-gray-50 transition px-4 rounded-lg gap-4 relative z-10"
                  >
                    <span className="text-base md:text-lg font-bold text-primary-navy font-plus-jakarta leading-snug">
                      {item.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openId === item.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className={`w-5 h-5 ${openId === item.id ? 'text-primary-blue' : 'text-primary-navy/40'} shrink-0`} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openId === item.id && (
                      <motion.div 
                        key={`content-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-6">
                          <p className="font-satoshi font-normal text-[16px] leading-[24px] md:text-[18px] md:leading-[28px] text-[#272727]">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <p className="text-text-secondary">No FAQs available.</p>
          )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
