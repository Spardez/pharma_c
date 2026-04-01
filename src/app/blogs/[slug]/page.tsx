"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { getData } from "@/lib/api";

export default function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const resolvedParams = await params;
        const response = await getData(`/blog/web/${resolvedParams.slug}`);
        console.log(response);

        if (response.status && response.data) {
          setBlog(response.data);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to fetch blog:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary-blue" />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
        <h1 className="text-3xl font-bold text-primary-navy">Blog Not Found</h1>
        <p className="text-text-secondary">The blog post you are looking for does not exist or may have been removed.</p>
        <Link href="/blogs" className="inline-flex items-center gap-2 mt-4 text-primary-blue font-semibold hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Blogs
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4">

        {/* Back link */}
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blogs
        </Link>
        <div className="max-w-5xl mx-auto">
          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug mb-4">
            {blog.title}
          </h1>
        

        {/* Hero image */}
        <div className="relative w-full h-[260px] sm:h-[320px] rounded-xl overflow-hidden mb-3">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Read time left, date right */}
        <div className="flex items-center justify-between text-sm mb-6">
          <span className="text-primary-blue font-medium">{blog.readTime}</span>
          <span className="text-gray-400">
            Publish{" "}
            {new Date(blog.dateOfPosting).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>

        {/* Divider */}
        <hr className="border-gray-100 mb-6" />

        {/* Content */}
        <div className="prose prose-gray prose-base max-w-none
          prose-headings:font-bold prose-headings:text-gray-900
          prose-p:text-gray-600 prose-p:leading-relaxed
          prose-a:text-primary-blue prose-li:text-gray-600">
          {blog.content ? (
            <div
              dangerouslySetInnerHTML={{
                __html: blog.content
                  .replace(/\n\n/g, "<br/><br/>")
                  .replace(/## (.*?)\n/g, "<h2>$1</h2>")
                  .replace(/### (.*?)\n/g, "<h3>$1</h3>")
                  .replace(/- (.*?)\n/g, "<li>$1</li>"),
              }}
            />
          ) : (
            <p>Content coming soon...</p>
          )}
        </div>
        </div>

      </div>
    </main>
  );
}