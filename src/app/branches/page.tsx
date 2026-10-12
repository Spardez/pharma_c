import BranchesClient from "./BranchesClient";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pharmacy Near Me | Pharm C Branches Dubai, Sharjah, Ajman",
  description:
    "Find your nearest Pharm C pharmacy in Dubai, Sharjah & Ajman. Check opening hours, get directions or call toll free 800 722 335.",
  keywords: [
    "pharmacy open near me 24 hours",
    "pharmacy open late near me",
    "wellness pharmacy near me",
    "24 hour pharmacy open near me",
  ],
  alternates: {
    canonical: "https://www.pharmc.ae/branches",
  },
  openGraph: {
    title: "Pharmacy Near Me | Pharm C Branches Dubai, Sharjah, Ajman",
    description:
      "Find your nearest Pharm C pharmacy in Dubai, Sharjah & Ajman. Check opening hours, get directions or call toll free 800 722 335.",
    url: "https://www.pharmc.ae/branches",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharmacy Near Me | Pharm C Branches Dubai, Sharjah, Ajman",
    description:
      "Find your nearest Pharm C pharmacy in Dubai, Sharjah & Ajman. Check opening hours, get directions or call toll free 800 722 335.",
  },
};

export default async function BranchesPage() {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/branches`, {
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
      <BranchesClient />
    </>
  );
}
