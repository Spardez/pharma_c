"use client";

import React from "react";
import BlogHero from "@/components/blogs/BlogHero";
import BlogGrid from "@/components/blogs/BlogGrid";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/common/CTASection";
import NewsletterSection from "@/components/blogs/NewsletterSection";
import blogsData from "@/data/blogs.json";

export default function BlogsPage() {
  const { cta } = blogsData;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <BlogHero />

      {/* Blog Grid Section */}
      <BlogGrid />

      {/* FAQ Section */}
      <FAQSection page="blog" />

      {/* Newsletter Section */}
      <NewsletterSection />

      {/* CTA Section */}
      {/* <CTASection 
        title={cta.title}
        description={cta.description}
        buttonText={cta.buttonText}
        buttonLink="/contact"
      /> */}
    </main>
  );
}
