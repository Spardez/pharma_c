import CareerHero from "@/components/career/CareerHero";
import JobGrid from "@/components/career/JobGrid";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/common/CTASection";
import careerData from "@/data/career.json";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/career`, { cache: "no-store" });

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

export default async function CareerPage() {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/career`, {
      next: { revalidate: 60 },
    });
    const seoitem = await res.json();
    seoData = seoitem.data;
  } catch (err) {
    console.error("Error loading SEO data:", err);
  }

  const { footerCTA } = careerData;

  return (
    <>
      {seoData?.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify(seoData.structuredData)
          }}
        />
      )}
      <CareerHero />
      <JobGrid />
      <FAQSection page="career" />
      <CTASection 
        title={footerCTA.title}
        description={footerCTA.description}
        buttonText={footerCTA.button}
        buttonLink="/contact"
      />
    </>
  );
}
