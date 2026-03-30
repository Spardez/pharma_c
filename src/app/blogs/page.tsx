"use client";

import React from "react";
import BlogHero from "@/components/blogs/BlogHero";
import BlogGrid from "@/components/blogs/BlogGrid";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/home/CTASection";
import blogsData from "@/data/blogs.json";

export default function BlogsPage() {
  const { faq, cta } = blogsData;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <BlogHero />

      {/* Blog Grid Section */}
      <BlogGrid />

      {/* FAQ Section */}
      <FAQSection faqData={faq} />

      {/* CTA Section */}
      <CTASection 
        title={cta.title}
        description={cta.description}
        buttonText={cta.buttonText}
      />
    </main>
  );
}
