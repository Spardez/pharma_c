import BmiHero from "@/components/health-check/BmiHero";
import BmiCalculator from "@/components/health-check/BmiCalculator";
import BmiInfo from "@/components/health-check/BmiInfo";
import CTASection from "@/components/common/CTASection";
import { Metadata } from "next";
import { BASE_URL } from "../../../../environment";

export const metadata: Metadata = {
  title: "BMI Calculator Online | Check Your BMI Free | Pharm C",
  description:
    "Use Pharm C's free BMI calculator to check your body mass index in seconds. Get guidance from certified pharmacists across the UAE.",
  keywords: ["BMI calculator UAE", "BMI calculator online"],
  alternates: {
    canonical: "https://www.pharmc.ae/health-check/bmi-calculator",
  },
  openGraph: {
    title: "BMI Calculator Online | Check Your BMI Free | Pharm C",
    description:
      "Use Pharm C's free BMI calculator to check your body mass index in seconds. Get guidance from certified pharmacists across the UAE.",
    url: "https://www.pharmc.ae/health-check/bmi-calculator",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BMI Calculator Online | Check Your BMI Free | Pharm C",
    description:
      "Use Pharm C's free BMI calculator to check your body mass index in seconds. Get guidance from certified pharmacists across the UAE.",
  },
};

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
