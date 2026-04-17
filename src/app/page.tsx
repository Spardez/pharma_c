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

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/home`, { cache: "no-store" });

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
        description="Join thousands of satisfied customers who trust Pharm-C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </>
  );
}
