import ServiceHero from "@/components/services/ServiceHero";
import ServiceGrid from "@/components/services/ServiceGrid";
import ServiceStats from "@/components/services/ServiceStats";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";
import CTASection from "@/components/common/CTASection";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/services`, { cache: "no-store" });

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

export default async function ServicesPage() {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/services`, {
      next: { revalidate: 60 },
    });
    const seoitem = await res.json();
    seoData = seoitem.data;
  } catch (err) {
    console.error("Error loading SEO data:", err);
  }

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
      <ServiceHero />
      <ServiceGrid />
      <ServiceStats />
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharm C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </>
  );
}
