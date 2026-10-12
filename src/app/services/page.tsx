import ServiceHero from "@/components/services/ServiceHero";
import ServiceGrid from "@/components/services/ServiceGrid";
import ServiceStats from "@/components/services/ServiceStats";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";
import CTASection from "@/components/common/CTASection";

export const metadata: Metadata = {
  title: "Pharm C Services | Medicine Delivery & 24/7 Pharmacy UAE",
  description:
    "Explore Pharm C services: 24/7 pharmacy, free express medicine delivery in Dubai, insurance acceptance, refill reminders & pharmacist guidance.",
  keywords: [
    "pharmacy delivery dubai",
    "online pharmacy dubai",
    "wellness pharmacy",
    "24 pharmacy near me",
  ],
  alternates: {
    canonical: "https://www.pharmc.ae/services",
  },
  openGraph: {
    title: "Pharm C Services | Medicine Delivery & 24/7 Pharmacy UAE",
    description:
      "Explore Pharm C services: 24/7 pharmacy, free express medicine delivery in Dubai, insurance acceptance, refill reminders & pharmacist guidance.",
    url: "https://www.pharmc.ae/services",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharm C Services | Medicine Delivery & 24/7 Pharmacy UAE",
    description:
      "Explore Pharm C services: 24/7 pharmacy, free express medicine delivery in Dubai, insurance acceptance, refill reminders & pharmacist guidance.",
  },
};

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
