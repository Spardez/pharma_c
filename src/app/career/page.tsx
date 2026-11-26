import CareerHero from "@/components/career/CareerHero";
import JobGrid from "@/components/career/JobGrid";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/common/CTASection";
import careerData from "@/data/career.json";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | Join Pharm C Pharmacy UAE",
  description:
    "Explore career opportunities and job openings at Pharm C Pharmacy across Dubai, Sharjah and Ajman. Join our healthcare team.",
  keywords: ["Pharm C careers", "pharmacy jobs Dubai", "pharmacist jobs UAE"],
  alternates: {
    canonical: "https://www.pharmc.ae/career",
  },
  openGraph: {
    title: "Careers | Join Pharm C Pharmacy UAE",
    description:
      "Explore career opportunities and job openings at Pharm C Pharmacy across Dubai, Sharjah and Ajman. Join our healthcare team.",
    url: "https://www.pharmc.ae/career",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers | Join Pharm C Pharmacy UAE",
    description:
      "Explore career opportunities and job openings at Pharm C Pharmacy across Dubai, Sharjah and Ajman. Join our healthcare team.",
  },
};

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
