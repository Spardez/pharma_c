import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBlogBySlug, getRecentBlogs, getAllBlogs } from "@/lib/blogs";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found | Pharm C",
      description: "The requested health article could not be found.",
    };
  }

  const title = blog.seoTitle || `${blog.title} | Pharm C`;
  const description =
    blog.metaDescription ||
    (blog.content ? blog.content.replace(/<[^>]*>/g, "").slice(0, 160) : blog.title);
  const canonicalUrl = `https://www.pharmc.ae/blogs/${blog.slug}`;
  const imageUrl = blog.image.startsWith("http")
    ? blog.image
    : `https://www.pharmc.ae${blog.image}`;

  return {
    title,
    description,
    keywords: blog.keywords || ["pharmacy UAE", "health advice"],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Pharm C",
      locale: "en_AE",
      type: "article",
      publishedTime: blog.dateOfPosting,
      images: [
        {
          url: imageUrl,
          alt: blog.imageAlt || blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

// Generate static params for known blogs
export async function generateStaticParams() {
  const blogs = await getAllBlogs();
  return blogs.map((b) => ({ slug: b.slug }));
}

function formatBlogContent(content: string) {
  if (!content) return "";
  if (content.includes("<p>") || content.includes("<h2") || content.includes("<div>")) {
    return content;
  }
  return content
    .replace(/\n\n/g, "<br/><br/>")
    .replace(/## (.*?)\n/g, "<h2 class='text-2xl font-bold mt-8 mb-4 text-gray-900'>$1</h2>")
    .replace(/### (.*?)\n/g, "<h3 class='text-xl font-bold mt-6 mb-3 text-gray-900'>$1</h3>")
    .replace(/- (.*?)\n/g, "<li class='ml-4 list-disc text-gray-700 my-1'>$1</li>");
}

export default async function BlogDetail({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const recentBlogs = await getRecentBlogs(blog.slug, 3);

  // Structured Data (JSON-LD) for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription || blog.title,
    image: blog.image.startsWith("http") ? blog.image : `https://www.pharmc.ae${blog.image}`,
    datePublished: blog.dateOfPosting,
    dateModified: blog.dateOfPosting,
    author: {
      "@type": "Organization",
      name: blog.writerName || "Pharm C Clinical Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Pharm C",
      logo: {
        "@type": "ImageObject",
        url: "https://www.pharmc.ae/logo/pharma_logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.pharmc.ae/blogs/${blog.slug}`,
    },
  };

  const faqJsonLd = blog.faqs && blog.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: blog.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  } : null;

  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      {/* Schema.org Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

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
            Back to Blogs
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content Area */}
          <article className="flex-1 lg:max-w-[calc(100%-380px)]">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-8">
              {blog.title}
            </h1>

            {/* Hero image */}
            <div className="relative w-full h-[300px] sm:h-[480px] rounded-3xl overflow-hidden mb-8 shadow-xl shadow-primary-blue/5">
              <Image
                src={blog.image}
                alt={blog.imageAlt || blog.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Writer Info & Read Time */}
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
                    {blog.writerName || "Pharm C Editorial"}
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

              {/* Read Time */}
              <div className="flex items-center gap-2 px-4 py-2 shrink-0 self-start sm:self-center">
                <span className="text-gray-600 font-semibold text-sm tracking-tight">
                  {blog.readTime || "5 min read"}
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div
              className="prose prose-lg prose-gray max-w-none
                prose-headings:font-bold prose-headings:text-gray-900
                prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-gray-600 prose-p:leading-relaxed prose-p:mb-6
                prose-a:text-primary-blue prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
                prose-strong:text-gray-900
                prose-img:rounded-2xl prose-img:shadow-lg
                prose-li:text-gray-600"
            >
              {blog.content ? (
                <div
                  dangerouslySetInnerHTML={{
                    __html: formatBlogContent(blog.content),
                  }}
                />
              ) : (
                <div className="py-20 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                  <p className="text-gray-400 font-medium">Content is being prepared...</p>
                </div>
              )}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:w-[340px] shrink-0">
            <div className="sticky top-28 space-y-10">
              {/* Recent Posts Section */}
              {recentBlogs.length > 0 && (
                <section>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">Recent Posts</h3>
                  <div className="space-y-4">
                    {recentBlogs.map((item) => (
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

              {/* Keywords / Tags Section */}
              {blog.keywords && blog.keywords.length > 0 && (
                <section className="pt-6 border-t border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Tags & Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {blog.keywords.map((keyword, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-gray-50 text-[13px] font-semibold text-gray-600 rounded-xl border border-gray-100 cursor-default"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* Quick Branch & Delivery Callout */}
              <div className="p-6 rounded-2xl bg-primary-navy text-white space-y-4">
                <h4 className="text-lg font-bold">24/7 Healthcare Support</h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Have questions about your prescription or symptoms? Talk directly with our UAE licensed pharmacists.
                </p>
                <div className="space-y-2 pt-2">
                  <a
                    href="tel:800722335"
                    className="block w-full py-2.5 px-4 text-center rounded-xl bg-primary-blue hover:bg-sky-400 font-bold text-sm text-white transition-colors"
                  >
                    Call Toll Free 800 722 335
                  </a>
                  <Link
                    href="/branches"
                    className="block w-full py-2.5 px-4 text-center rounded-xl border border-white/20 hover:bg-white/10 font-bold text-sm text-white transition-colors"
                  >
                    Find Nearest Branch
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
