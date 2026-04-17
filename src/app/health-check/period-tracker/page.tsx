import PeriodHero from "@/components/health-check/PeriodHero";
import PeriodCalculator from "@/components/health-check/PeriodCalculator";
import PeriodInfo from "@/components/health-check/PeriodInfo";
import { BASE_URL } from "../../../../environment";
import { Metadata } from "next";
import CTASection from "@/components/common/CTASection";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/period`, { cache: "no-store" });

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

const PeriodTrackerPage = async () => {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/period`, {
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
      <PeriodHero
        title="Track Your Wellness Cycle"
        description="Stay prepared and in control of your health. Use our cycle tracker to predict your next period, understand your symptoms, and manage your monthly wellness with ease."
        backgroundImage="/health/periodhero.webp"
      />
      
      <div className="">
        <PeriodCalculator />
      </div>

      <PeriodInfo />
      
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharma-C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </main>
  );
};

export default PeriodTrackerPage;
