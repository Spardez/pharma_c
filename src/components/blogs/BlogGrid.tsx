"use client";

import React from "react";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import blogsData from "@/data/blogs.json";

const BlogGrid = () => {
  const { blogList } = blogsData;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#0F172A] font-plus-jakarta">
            {blogList.title}
          </h2>
          <p className="text-[#64748B] font-satoshi max-w-2xl mx-auto text-sm md:text-base">
            {blogList.description}
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {blogList.blogs.map((blog, index) => (
            <div
              key={index}
              className="group bg-white overflow-hidden transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden rounded-xl mb-6 shadow-sm">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="space-y-4">
                {/* Meta */}
                <div className="flex justify-between items-center text-xs md:text-sm text-[#64748B] font-satoshi">
                  <div className="flex items-center gap-1.5 font-medium">
                    {blog.readTime}
                  </div>
                  <span className="font-medium">{blog.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-[#0F172A] leading-tight group-hover:text-primary-blue transition-colors font-plus-jakarta">
                  {blog.title}
                </h3>

                {/* CTA */}
                <button className="flex items-center gap-2 text-sm font-bold text-primary-navy hover:text-primary-blue transition-all group/btn">
                  Read Now
                  <div className="w-5 h-5 rounded-full bg-primary-blue/10 flex items-center justify-center group-hover/btn:bg-primary-blue group-hover/btn:text-white transition-colors">
                    <ArrowRight size={12} strokeWidth={3} className="text-primary-blue group-hover/btn:text-white" />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGrid;
