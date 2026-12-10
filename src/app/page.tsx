import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import BranchLocations from "@/components/home/BranchLocations";
import HealthTools from "@/components/home/HealthTools";
import CommunityCommitment from "@/components/home/CommunityCommitment";
import BlogSection from "@/components/home/BlogSection";
import CTASection from "@/components/common/CTASection";
import About from "@/components/home/About";
import CoreValues from "@/components/home/CoreValues";
import WhyChooseUS from "@/components/home/WhyChooseUS";
import Testimonials from "@/components/home/Testimonials";
import { BASE_URL } from "../../environment";
import { Metadata } from "next";
import StickyBranchButton from "@/components/home/StickyBranchButton";
import TeamSection from "@/components/about/TeamSection";
// Changes
export const metadata: Metadata = {
  title: "Pharm C | 24 Hour Pharmacy & Online Pharmacy in Dubai, UAE",
  description:
    "Pharm C is your neighbourhood pharmacy in Dubai, Sharjah & Ajman. 24/7 service, free express home delivery & insurance accepted. Call 800 722 335.",
  keywords: [
    "online pharmacy dubai",
    "24 hour pharmacy open near me",
    "pharmacy delivery dubai",
  ],
  alternates: {
    canonical: "https://www.pharmc.ae/",
  },
  openGraph: {
    title: "Pharm C | 24 Hour Pharmacy & Online Pharmacy in Dubai, UAE",
    description:
      "Pharm C is your neighbourhood pharmacy in Dubai, Sharjah & Ajman. 24/7 service, free express home delivery & insurance accepted. Call 800 722 335.",
    url: "https://www.pharmc.ae/",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharm C | 24 Hour Pharmacy & Online Pharmacy in Dubai, UAE",
    description:
      "Pharm C is your neighbourhood pharmacy in Dubai, Sharjah & Ajman. 24/7 service, free express home delivery & insurance accepted. Call 800 722 335.",
  },
};

export default async function Home() {
  let seoData = null;

  try {
    const seores = await fetch(`${BASE_URL}seo/get/home`, {
      next: { revalidate: 60 },
    });
    const seoitem = await seores.json();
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
      {/* <StickyBranchButton /> */}
      <Hero />
      <Stats />
      <CoreValues />
      <About />
      <WhyChooseUS/>
      <BranchLocations />
      <CommunityCommitment />
      <HealthTools />
      <TeamSection/>
      <BlogSection />
      <Testimonials />
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharm C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </>
  );
}
