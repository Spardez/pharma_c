import Image from "next/image";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(`${BASE_URL}seo/get/privacy`, { cache: "no-store" });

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

const PrivacyPolicy = async () => {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/privacy`, {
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
          <h1 className="text-4xl sm:text-5xl md:text-5xl  font-semibold text-white tracking-tight max-w-2xl font-plus-jakarta">
            Privacy Policy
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

        <p className="text-gray-700 leading-relaxed mb-12 italic">
          At Pharm C, we are committed to protecting your privacy in accordance with UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data.
        </p>

        <div className="space-y-12 text-gray-800">
          {/* Information We Collect */}
          <section>
            <h2 className="text-xl font-bold mb-6 font-plus-jakarta">1. Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-4">
              <li><strong>Personal Details:</strong> Name, email address, and phone number when you use our contact forms or apply for a career.</li>
              <li><strong>Health Data:</strong> Information voluntarily entered into our Period Tracker or BMI Calculator.</li>
              <li><strong>Technical Data:</strong> IP address and cookies to improve website performance.</li>
            </ul>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="text-xl font-bold mb-6 font-plus-jakarta">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To provide calculated health results (Period Tracker/BMI).</li>
              <li>To respond to inquiries and provide customer support.</li>
              <li>To process job applications.</li>
              <li>To send refill reminders (if opted-in).</li>
            </ul>
          </section>

          {/* Data Storage & Security */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">3. Data Storage & Security</h2>
            <p className="leading-relaxed">
              We implement industry-standard security measures to protect your data. In compliance with UAE health data laws, your sensitive health information is handled with extreme confidentiality and is not shared with third parties for marketing purposes.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">4. Cookies</h2>
            <p className="leading-relaxed">
              We use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though some features of the site may not function properly.
            </p>
          </section>

          {/* Disclosure of Data */}
          <section>
            <h2 className="text-xl font-bold mb-4 font-plus-jakarta">5. Disclosure of Data</h2>
            <p className="leading-relaxed">
              We may disclose personal information if required by UAE law, or to government regulatory authorities (such as MOHAP) when necessary for public health or legal compliance.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-xl font-bold mb-6 font-plus-jakarta">6. Your Rights</h2>
            <p className="mb-4">Under UAE law, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Request access to the personal data we hold about you.</li>
              <li>Request the correction or deletion of your data.</li>
              <li>Withdraw consent for data processing at any time.</li>
            </ul>
          </section>

          {/* Contact Us */}
          <section className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
            <h2 className="text-xl font-bold mb-6 font-plus-jakarta">7. Contact Us</h2>
            <div className="space-y-3 font-satoshi">
              <p>For any questions regarding this Privacy Policy or your data, please contact us at:</p>
              <div className="pt-4 space-y-2 font-medium">
                <p>Email: <a href="mailto:info@pharma-c.ae" className="text-primary-blue hover:underline">info@pharma-c.ae</a></p>
                <p>Address: Sharjah, United Arab Emirates</p>
                <p>Phone: <a href="tel:+97161234567" className="text-primary-blue hover:underline">+971 6 123 4567</a></p>
              </div>
            </div>
          </section>
        </div>

      </div>
    </main>
  );
};

export default PrivacyPolicy;
