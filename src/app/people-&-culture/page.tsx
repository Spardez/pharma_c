import PeopleHero from "@/components/people-&-culture/PeopleHero";
import { WhoWeAre } from "@/components/people-&-culture/WhoWeAre";
import { PeopleDefine } from "@/components/people-&-culture/PeopleDefine";
import { PeopleLife } from "@/components/people-&-culture/PeopleLife";
import { PeopleTeam } from "@/components/people-&-culture/PeopleTeam";
import { PeopleRecruit } from "@/components/people-&-culture/PeopleRecruit";
import { HowWeWork } from "@/components/people-&-culture/HowWeWork";
import { BASE_URL } from "../../../environment";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "People & Culture | Life at Pharm C Pharmacy UAE",
  description:
    "Discover the people and culture behind Pharm C, a growing UAE pharmacy chain built on care, honesty, quality and community.",
  keywords: ["Pharm C pharmacy"],
  alternates: {
    canonical: "https://www.pharmc.ae/people-&-culture",
  },
  openGraph: {
    title: "People & Culture | Life at Pharm C Pharmacy UAE",
    description:
      "Discover the people and culture behind Pharm C, a growing UAE pharmacy chain built on care, honesty, quality and community.",
    url: "https://www.pharmc.ae/people-&-culture",
    siteName: "Pharm C",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "People & Culture | Life at Pharm C Pharmacy UAE",
    description:
      "Discover the people and culture behind Pharm C, a growing UAE pharmacy chain built on care, honesty, quality and community.",
  },
};

export default async function PeoplePage() {
  let seoData = null;

  try {
    const res = await fetch(`${BASE_URL}seo/get/people-&-culture`, {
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
      <PeopleHero />
      <WhoWeAre />
      <HowWeWork />
      <PeopleDefine />
      <PeopleLife />
      <PeopleTeam />
      <PeopleRecruit />
    </>
  );
}
