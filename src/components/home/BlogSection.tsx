"use client";
import React from "react";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import data from "@/data/home.json";

const BlogSection = () => {
  const blogs = data?.blogs || [];

  return (
    <section className="py-20 bg-[#fff]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-semibold text-[#0F172A]">
              Our Blogs
            </h2>
            <p className="text-[#64748B] mt-2 max-w-md">
              As the UAE's fastest-growing pharmacy chain, we offer more than just medicines.
            </p>
          </div>

          <button className="inline-flex items-center gap-4 bg-[#12284C] text-white pl-6 pr-1.5 py-1.5 rounded-xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-md">
            <span className="text-sm font-semibold">More Blogs</span>
            <div className="w-9 h-9 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
              <ArrowRight className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
          </button>
        </div>

        {/* Blog Grid */}
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            initial: {},
            animate: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogs.map((blog, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 0, scale: 0.95 },
                animate: { opacity: 1, scale: 1 }
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">

                {/* Meta */}
                <div className="flex justify-between text-sm text-[#64748B]">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    {blog.readTime}
                  </div>
                  <span>{blog.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#0F172A] leading-snug group-hover:text-blue-600 transition">
                  {blog.title}
                </h3>

                {/* CTA */}
                <button className="flex items-center gap-2 text-sm font-semibold text-[#12284C] hover:text-[#00A1E4] transition-all group">
                  Read Now 
                  <div className="w-7 h-7 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
                    <ArrowRight className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
                  </div>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;