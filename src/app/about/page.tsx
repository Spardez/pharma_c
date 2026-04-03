import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import CoreValues from "@/components/about/CoreValues";
import MissionVision from "@/components/about/MissionVision";
import CTASection from "@/components/common/CTASection";
import Timeline from "@/components/about/Timeline";
import FounderBio from "@/components/about/FounderBio";
import WhyChoosePharmC from "@/components/about/WhyChoosePharmC";
import TeamSection from "@/components/about/TeamSection";

import FAQSection from "@/components/contact/FAQSection";
import NewsletterSection from "@/components/blogs/NewsletterSection";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <CoreValues />
      <Timeline/>
      <FounderBio/>
      <WhyChoosePharmC/>
      <TeamSection/>
      <FAQSection page="about" />
      <NewsletterSection 
        title="Stay Informed on Wellness" 
        bgColor="bg-primary-blue" 
      />
      {/* <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharm-C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      /> */}
    </>
  );
}

