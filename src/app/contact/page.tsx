import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/common/CTASection";
import contactData from "@/data/contact.json";
import NewsletterSection from "@/components/blogs/NewsletterSection";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Pharm C Pharmacy | Call 800 722 335 | UAE",
  description:
    "Contact Pharm C for prescriptions, medicine delivery or branch details. Call toll free 800 722 335 or email info@pharmc.ae.",
  keywords: ["pharmacy delivery dubai", "Pharm C toll free"],
  alternates: {
    canonical: "https://www.pharmc.ae/contact",
  },
  openGraph: {
    title: "Contact Pharm C Pharmacy | Call 800 722 335 | UAE",
    description:
      "Contact Pharm C for prescriptions, medicine delivery or branch details. Call toll free 800 722 335 or email info@pharmc.ae.",
    url: "https://www.pharmc.ae/contact",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Pharm C Pharmacy | Call 800 722 335 | UAE",
    description:
      "Contact Pharm C for prescriptions, medicine delivery or branch details. Call toll free 800 722 335 or email info@pharmc.ae.",
  },
};

export default async function ContactPage() {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/contact`, {
      next: { revalidate: 60 },
    });
    const seoitem = await res.json();
    seoData = seoitem.data;
  } catch (err) {
    console.error("Error loading SEO data:", err);
  }

  const { footerCTA } = contactData;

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
      <ContactHero />
      <ContactForm />
      <NewsletterSection 
        bgColor="bg-primary-navy" 
      />
      <FAQSection page="contact" />
      <CTASection 
        title={footerCTA.title}
        description={footerCTA.description}
        buttonText={footerCTA.button}
        buttonLink="/branches"
      />
    </>
  );
}
