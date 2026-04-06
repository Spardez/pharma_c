import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import CoreValues from "@/components/about/CoreValues";
import MissionVision from "@/components/about/MissionVision";
import Timeline from "@/components/about/Timeline";
import FounderBio from "@/components/about/FounderBio";
import WhyChoosePharmC from "@/components/about/WhyChoosePharmC";
import TeamSection from "@/components/about/TeamSection";
import FAQSection from "@/components/contact/FAQSection";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";
import NewsletterSection from "@/components/blogs/NewsletterSection";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/about`, { cache: "no-store" });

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

export default async function AboutPage() {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/about`, {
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
      <AboutHero />
      <OurStory />
      <MissionVision />
      <CoreValues />
      <Timeline/>
      <FounderBio/>
      <WhyChoosePharmC/>
      <TeamSection/>
      <FAQSection page="about" />
      <NewsletterSection 
        title="Stay Informed on Wellness" 
        bgColor="bg-primary-blue" 
      />
    </>
  );
}
