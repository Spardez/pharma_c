"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { getData } from "@/lib/api";

export default function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const [blog, setBlog] = useState<any>(null);
  const [recentBlogs, setRecentBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const resolvedParams = await params;
        
        // Fetch current blog
        const response = await getData(`/blog/web/${resolvedParams.slug}`);
        
        if (response.status && response.data) {
          setBlog(response.data);
          
          // Fetch recent blogs for sidebar
          const listResponse = await getData("/blog/weblist?limit=4");
          if (listResponse.status && listResponse.data) {
            // Filter out current blog and take top 3
            const filtered = listResponse.data
              .filter((b: any) => b.slug !== resolvedParams.slug)
              .slice(0, 3);
            setRecentBlogs(filtered);
          }
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to fetch blog data:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back link */}
        <div className="mb-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary-blue transition-colors group"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-200 group-hover:border-primary-blue transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            Back
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content Area (Left side on desktop) */}
          <div className="flex-1 lg:max-w-[calc(100%-380px)]">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-8">
              {blog.title}
            </h1>

            {/* Hero image */}
            <div className="relative w-full h-[300px] sm:h-[480px] rounded-3xl overflow-hidden mb-8 shadow-xl shadow-primary-blue/5">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Writer Info & Read Time (Below hero image) */}
            <div className="flex flex-row sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-primary-blue/10 shrink-0">
                  <Image
                    src={blog.writerImage || "https://res.cloudinary.com/dzt6t8yox/image/upload/v1711974000/default-avatar_v1.png"}
                    alt={blog.writerName || "Writer"}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900 text-sm">
                    {blog.writerName || "Pharma-C Editorial"}
                  </span>
                  <span className="text-xs text-gray-400 font-medium tracking-wide uppercase">
                    {new Date(blog.dateOfPosting).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
              
              {/* Read Time on the Right */}
              <div className="flex items-center gap-2 px-4 py-2  shrink-0 self-start sm:self-center">
                <span className="text-gray-600 font-semibold text-sm tracking-tight">
                  {blog.readTime || "5 min read"}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg prose-gray max-w-none
              prose-headings:font-bold prose-headings:text-gray-900
              prose-p:text-gray-600 prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-primary-blue prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
              prose-strong:text-gray-900
              prose-img:rounded-2xl prose-img:shadow-lg
              prose-li:text-gray-600">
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
                <div className="py-20 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                  <p className="text-gray-400 font-medium">Content is being prepared...</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar (Right side on desktop) */}
          <aside className="lg:w-[340px] shrink-0">
            <div className="sticky top-28 space-y-10">
              {/* Recent Posts Section */}
              {recentBlogs.length > 0 && (
                <section>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">Recent Posts</h3>
                  <div className="space-y-4">
                    {recentBlogs.map((item: any) => (
                      <Link 
                        key={item.id} 
                        href={`/blogs/${item.slug}`}
                        className="group block p-3 rounded-2xl border border-gray-100 hover:border-primary-blue/30 hover:bg-primary-blue/[0.02] hover:shadow-lg hover:shadow-primary-blue/5 transition-all duration-300 bg-white"
                      >
                        <div className="flex gap-4 items-center">
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-sm">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug group-hover:text-primary-blue transition-colors">
                              {item.title}
                            </h4>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Keywords Section (Now below Recent Posts) */}
              {blog.keywords && blog.keywords.length > 0 && (
                <section className="pt-6 border-t border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Tags & Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {blog.keywords.map((keyword: string, idx: number) => (
                      <span 
                        key={idx}
                        className="px-4 py-2 bg-gray-50 text-[13px] font-semibold text-gray-600 rounded-xl border border-gray-100  cursor-default"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}