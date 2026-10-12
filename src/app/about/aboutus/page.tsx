import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import CoreValues from "@/components/about/CoreValues";
import MissionVision from "@/components/about/MissionVision";
import Timeline from "@/components/about/Timeline";
import FounderBio from "@/components/about/FounderBio";
import WhyChoosePharmC from "@/components/about/WhyChoosePharmC";
import FAQSection from "@/components/contact/FAQSection";
import { BASE_URL } from "../../../../environment";
import { Metadata } from "next";
import NewsletterSection from "@/components/blogs/NewsletterSection";

export const metadata: Metadata = {
  title: "About Pharm C | Trusted Pharmacy Chain in the UAE",
  description:
    "Meet Pharm C, the UAE's fast-growing pharmacy chain. Certified pharmacists, transparent pricing and personal care across Dubai, Sharjah & Ajman.",
  keywords: ["wellness pharmacy", "Pharm C pharmacy"],
  alternates: {
    canonical: "https://www.pharmc.ae/about/aboutus",
  },
  openGraph: {
    title: "About Pharm C | Trusted Pharmacy Chain in the UAE",
    description:
      "Meet Pharm C, the UAE's fast-growing pharmacy chain. Certified pharmacists, transparent pricing and personal care across Dubai, Sharjah & Ajman.",
    url: "https://www.pharmc.ae/about/aboutus",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Pharm C | Trusted Pharmacy Chain in the UAE",
    description:
      "Meet Pharm C, the UAE's fast-growing pharmacy chain. Certified pharmacists, transparent pricing and personal care across Dubai, Sharjah & Ajman.",
  },
};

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
      <FAQSection page="about" />
      <NewsletterSection 
        title="Stay Informed on Wellness" 
        bgColor="bg-primary-blue" 
      />
    </>
  );
}
