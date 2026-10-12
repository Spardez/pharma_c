import PeriodHero from "@/components/health-check/PeriodHero";
import PeriodCalculator from "@/components/health-check/PeriodCalculator";
import PeriodInfo from "@/components/health-check/PeriodInfo";
import { BASE_URL } from "../../../../environment";
import { Metadata } from "next";
import CTASection from "@/components/common/CTASection";

export const metadata: Metadata = {
  title: "Period Tracker & Calculator | Next Period Date | Pharm C",
  description:
    "Track your cycle and predict your next period date with Pharm C's free period tracker. Simple and easy to use.",
  keywords: [
    "period tracker",
    "period calculator",
    "next period date calculator",
  ],
  alternates: {
    canonical: "https://www.pharmc.ae/health-check/period-tracker",
  },
  openGraph: {
    title: "Period Tracker & Calculator | Next Period Date | Pharm C",
    description:
      "Track your cycle and predict your next period date with Pharm C's free period tracker. Simple and easy to use.",
    url: "https://www.pharmc.ae/health-check/period-tracker",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Period Tracker & Calculator | Next Period Date | Pharm C",
    description:
      "Track your cycle and predict your next period date with Pharm C's free period tracker. Simple and easy to use.",
  },
};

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
        description="Join thousands of satisfied customers who trust Pharm C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </main>
  );
};

export default PeriodTrackerPage;
