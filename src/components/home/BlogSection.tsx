"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { getData } from "@/lib/api";

const BlogSection = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await getData("/blog/weblist?limit=3");
        if (response.status) {
          setBlogs(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch blogs for home:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <section className="py-20 bg-[#fff]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-col  gap-6 mb-12">
          <div>
            <h2 className=" font-plus-jakarta font-medium text-[32px] leading-[1.2] md:text-[36px] md:leading-[42px] lg:text-[40px] lg:leading-[48px] text-black">
              Our Blogs
            </h2>
            <p className="text-black mt-2 max-w-xl font-satoshi font-normal text-[18px] leading-[1.6] md:text-[18px] md:leading-[26px] lg:text-[20px] lg:leading-[28px]">
              Expert health tips and the latest medical insights, curated by the Pharm C team to keep you and your family thriving.
            </p>
          </div>

          <Link href="/blogs" className="inline-flex w-fit items-center gap-3 md:gap-4 bg-[#12284C] text-white pl-4 md:pl-6 pr-1.5 py-1.5 rounded-xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-md">
            <span className="text-[12px] md:text-sm font-semibold">More Blogs</span>
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-white" strokeWidth={2.5} />
            </div>
          </Link>
        </div>

        {/* Blog Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary-blue" />
          </div>
        ) : blogs.length > 0 ? (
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
              <Link href={`/blogs/${blog.slug}`} key={index} className="block group">
                <motion.div
                  variants={{
                    initial: { opacity: 0, scale: 0.95 },
                    animate: { opacity: 1, scale: 1 }
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden shrink-0">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4 flex flex-col flex-1">

                    {/* Meta */}
                    <div className="flex justify-between text-sm text-[#64748B]">
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        {blog.readTime}
                      </div>
                      <span>
                        {new Date(blog.dateOfPosting).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-plus-jakarta font-medium text-[18px] leading-[1.4] md:text-[18px] md:leading-[28px] lg:text-[20px] lg:leading-[32px] text-black group-hover:text-primary-blue transition">
                      {blog.title}
                    </h3>

                    {/* CTA */}
                    <div className="mt-auto pt-4">
                      <button className="flex items-center gap-2 text-sm font-semibold text-[#12284C] hover:text-[#00A1E4] transition-all group-hover:text-[#00A1E4]">
                        Read Now
                        <div className="w-7 h-7 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
                          <ArrowRight className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
                        </div>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20 text-[#64748B]">
            No blogs available at the moment.
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;