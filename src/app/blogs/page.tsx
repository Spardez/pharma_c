import BlogHero from "@/components/blogs/BlogHero";
import BlogGrid from "@/components/blogs/BlogGrid";
import FAQSection from "@/components/contact/FAQSection";
import NewsletterSection from "@/components/blogs/NewsletterSection";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";
import blogsData from "@/data/blogs.json";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/blogs`, { cache: "no-store" });

    if (!res.ok) return {};

    const seoResponse = await res.json();
    const seo = seoResponse?.data;

    if (!seo) return {};

    return {
      title: seo.metaTitle,
      description: seo.metaDescription,
      keywords: seo.metaKeywords,
      robots: seo.robots,
      openGraph: {
        title: seo.ogTitle || seo.metaTitle,
        description: seo.ogDescription || seo.metaDescription,
        images: seo.ogImage ? [{ url: seo.ogImage }] : [],
      },
      alternates: {
        canonical: seo.canonicalUrl,
      },
    };
  } catch (err) {
    console.error("Error fetching SEO metadata:", err);
    return {};
  }
}

export default async function BlogsPage() {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/blogs`, {
      next: { revalidate: 60 },
    });
    const seoitem = await res.json();
    seoData = seoitem.data;
  } catch (err) {
    console.error("Error loading SEO data:", err);
  }

  const { cta } = blogsData;

  return (
    <main className="min-h-screen">
      {seoData?.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify(seoData.structuredData)
          }}
        />
      )}
      {/* Hero Section */}
      <BlogHero />

      {/* Blog Grid Section */}
      <BlogGrid />

      {/* FAQ Section */}
      <FAQSection page="blog" />

      {/* Newsletter Section */}
      <NewsletterSection />
    </main>
  );
}
