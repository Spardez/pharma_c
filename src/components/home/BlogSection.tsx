"use client";
import React from "react";
import Image from "next/image";
import { Clock } from "lucide-react";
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

          <button className="bg-[#1D4ED8] text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md hover:bg-blue-700 transition">
            More Blogs →
          </button>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden transition duration-300"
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
                <button className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:gap-3 transition">
                  Read Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;