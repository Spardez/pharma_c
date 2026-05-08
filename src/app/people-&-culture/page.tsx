import PeopleHero from "@/components/people-&-culture/PeopleHero";
import { WhoWeAre } from "@/components/people-&-culture/WhoWeAre";
import { PeopleDefine } from "@/components/people-&-culture/PeopleDefine";
import { PeopleLife } from "@/components/people-&-culture/PeopleLife";
import { PeopleTeam } from "@/components/people-&-culture/PeopleTeam";
import { PeopleRecruit } from "@/components/people-&-culture/PeopleRecruit";
import { HowWeWork } from "@/components/people-&-culture/HowWeWork";
// export async function generateMetadata(): Promise<Metadata> {
//   try {
//     const res = await fetch(`${BASE_URL}seo/get/services`, { cache: "no-store" });

//     if (!res.ok) return {};

//     const seoResponse = await res.json();
//     const seo = seoResponse?.data;

//     if (!seo) return {};

//     return {
//       title: seo.metaTitle,
//       description: seo.metaDescription,
//       keywords: seo.metaKeywords,
//       robots: seo.robots,
//       openGraph: {
//         title: seo.ogTitle || seo.metaTitle,
//         description: seo.ogDescription || seo.metaDescription,
//         images: seo.ogImage ? [{ url: seo.ogImage }] : [],
//       },
//       alternates: {
//         canonical: seo.canonicalUrl,
//       },
//     };
//   } catch (err) {
//     console.error("Error fetching SEO metadata:", err);
//     return {};
//   }
// }

export default async function PeoplePage() {
  // let seoData = null;

  //   try {
  //     const res = await fetch(`${BASE_URL}seo/get/services`, {
  //       next: { revalidate: 60 },
  //     });
  //     const seoitem = await res.json();
  //     seoData = seoitem.data;
  //   } catch (err) {
  //     console.error("Error loading SEO data:", err);
  //   }

  return (
    <>
      {/* {seoData?.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify(seoData.structuredData)
          }}
        />
      )} */}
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
