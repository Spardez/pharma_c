import Image from "next/image";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/terms`, { cache: "no-store" });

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

const TermsOfService = async () => {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/terms`, {
      next: { revalidate: 60 },
    });
    const seoitem = await res.json();
    seoData = seoitem.data;
  } catch (err) {
    console.error("Error loading SEO data:", err);
  }

  return (
    <main className="min-h-screen bg-white pb-20 font-satoshi">
      {seoData?.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify(seoData.structuredData)
          }}
        />
      )}
      {/* Official Header Section - Responsive Layout */}
      <section className="bg-primary-navy h-[40vh] sm:h-[40vh] px-6 sm:px-12 pb-8 sm:pb-12 flex items-end">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 sm:gap-8">
          <h1 className="text-4xl sm:text-5xl md:text-5xl  font-semibold text-white tracking-tight max-w-5xl font-plus-jakarta">
            Terms and Conditions
          </h1>
          <div className="shrink-0">
            <Image
              src="/logo/logowhite.png"
              alt="Pharma-C Logo"
              width={180}
              height={60}
              className="object-contain w-[100px] sm:w-[150px] md:w-[180px]"
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="border-b border-gray-200 pb-8 mb-12">
          <p className="text-gray-500 font-medium">Effective Date: April 3, 2026</p>
        </div>

        <div className="space-y-10 text-gray-800">
          {/* Acceptance */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">1. Acceptance of Terms</h2>
            <p className="leading-relaxed">
              By accessing the Pharm C website (https://www.google.com/search?q=pharma.code-ox.com) and using our health tools (BMI Calculator, Period Tracker), you agree to be bound by these Terms of Service and all applicable laws in the United Arab Emirates.
            </p>
          </section>

          {/* No Medical Advice */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">2. No Medical Advice</h2>
            <p className="leading-relaxed">
              The content on this website, including results from the Period Tracker and BMI Calculator, is for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a Pharm C pharmacist or a qualified physician regarding medical conditions.
            </p>
          </section>

          {/* Use of Health Tools */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">3. Use of Health Tools</h2>
            <div className="space-y-4">
              <p><strong>Period Tracker/BMI:</strong> Use of these tools is voluntary. Data processed is used only to provide the calculated result.</p>
              <p><strong>Accuracy:</strong> While we strive for accuracy, Pharm C is not responsible for decisions made based on automated tool results.</p>
            </div>
          </section>

          {/* Prescription Policy */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">4. Prescription Policy</h2>
            <p className="leading-relaxed">
              In compliance with UAE law, certain medications require a valid prescription from a licensed UAE physician. Pharm C reserves the right to refuse the dispensing of any medication if a valid prescription is not presented at our physical branches.
            </p>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">5. Intellectual Property</h2>
            <p className="leading-relaxed">
              All content, logos, and designs on this website are the property of Pharm C. Unauthorized use or reproduction is strictly prohibited.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">6. Limitation of Liability</h2>
            <p className="leading-relaxed">
              Pharm C shall not be liable for any indirect, incidental, or consequential damages arising from your use of the website or its digital tools.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">7. Governing Law</h2>
            <p className="leading-relaxed">
              These terms are governed by the laws of the United Arab Emirates as applied in the Emirates of Dubai, Sharjah, and Ajman. Any disputes shall be subject to the exclusive jurisdiction of the UAE courts.
            </p>
          </section>
        </div>

      </div>
    </main>
  );
};

export default TermsOfService;
