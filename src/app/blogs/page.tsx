import BlogHero from "@/components/blogs/BlogHero";
import BlogGrid from "@/components/blogs/BlogGrid";
import FAQSection from "@/components/contact/FAQSection";
import NewsletterSection from "@/components/blogs/NewsletterSection";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";
import blogsData from "@/data/blogs.json";

export const metadata: Metadata = {
  title: "Health Blog | Pharmacy Tips & Wellness Advice | Pharm C",
  description:
    "Expert health tips, wellness advice and medicine guidance from the Pharm C pharmacist team to keep you and your family healthy.",
  keywords: ["wellness pharmacy", "pharmacy health tips"],
  alternates: {
    canonical: "https://www.pharmc.ae/blogs",
  },
  openGraph: {
    title: "Health Blog | Pharmacy Tips & Wellness Advice | Pharm C",
    description:
      "Expert health tips, wellness advice and medicine guidance from the Pharm C pharmacist team to keep you and your family healthy.",
    url: "https://www.pharmc.ae/blogs",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health Blog | Pharmacy Tips & Wellness Advice | Pharm C",
    description:
      "Expert health tips, wellness advice and medicine guidance from the Pharm C pharmacist team to keep you and your family healthy.",
  },
};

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
