"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight, Loader2 } from "lucide-react";
import { getData } from "@/lib/api";
import blogsData from "@/data/blogs.json";
import { motion } from "framer-motion";

const BlogGrid = () => {
  const { blogList } = blogsData;
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await getData("/blog/weblist");
        if (response.status) {
          setBlogs(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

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
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    },
  };

  return (
    <section className="py-20 bg-[#F7F6F6]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="font-plus-jakarta font-medium text-[32px] leading-[38px] sm:text-[36px] sm:leading-[44px] md:text-[38px] md:leading-[46px] lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-black">
            {blogList.title}
          </h2>
          <p className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-center max-w-2xl mx-auto">
            {blogList.description}
          </p>
        </motion.div>

        {/* Blog Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary-blue" />
          </div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
          >
            {blogs.map((blog, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="h-full"   
              >
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="group flex flex-col h-full overflow-hidden transition-all duration-300 cursor-pointer"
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
                  <div className="flex flex-col flex-1 gap-4">
                    {/* Meta */}
                    <div className="flex justify-between items-center text-xs md:text-sm text-[#64748B] font-satoshi">
                      <div className="flex items-center gap-1.5 font-medium">
                        {blog.readTime}
                      </div>
                      <span className="font-medium">
                        {new Date(blog.dateOfPosting).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="flex-1 text-lg md:text-xl font-bold text-[#0F172A] leading-tight group-hover:text-primary-blue transition-colors font-plus-jakarta">
                      {blog.title}
                    </h3>

                    {/* CTA */}
                    <div className="mt-auto flex items-center gap-2 text-sm font-bold text-primary-navy hover:text-primary-blue transition-all group/btn">
                      Read Now
                      <div className="bg-primary-blue rounded-full p-1 ml-1">
                  <ArrowRight className="w-3 h-3 text-white group-hover:translate-x-0.5 transition-transform" />
                </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default BlogGrid;
