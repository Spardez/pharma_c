import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import CoreValues from "@/components/about/CoreValues";
import MissionVision from "@/components/about/MissionVision";
import CTASection from "@/components/home/CTASection";
import Timeline from "@/components/about/Timeline";
import FounderBio from "@/components/about/FounderBio";
import WhyChoosePharmC from "@/components/about/WhyChoosePharmC";
import TeamSection from "@/components/about/TeamSection";

import FAQSection from "@/components/contact/FAQSection";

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
      <CTASection />
    </>
  );
}

