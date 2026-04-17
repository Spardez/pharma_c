import BmiHero from "@/components/health-check/BmiHero";
import BmiCalculator from "@/components/health-check/BmiCalculator";
import BmiInfo from "@/components/health-check/BmiInfo";
import CTASection from "@/components/common/CTASection";
import { Metadata } from "next";
import { BASE_URL } from "../../../../environment";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/bmi`, { cache: "no-store" });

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

const BmiCalculatorPage = async () => {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/bmi`, {
      next: { revalidate: 60 },
    });
    const seoitem = await res.json();
    seoData = seoitem.data;
  } catch (err) {
    console.error("Error loading SEO data:", err);
  }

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
      <BmiHero
        title="Check Your Body Mass Index"
        description="Understanding your BMI is a vital step in managing your health. Use our simple tool to get instant insights into your body composition."
        backgroundImage="/bmihero.webp"
      />
      
      <BmiCalculator />
      
      <BmiInfo />
      
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharm C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </main>
  );
};

export default BmiCalculatorPage;
