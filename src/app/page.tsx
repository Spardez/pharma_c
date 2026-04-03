import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import BranchLocations from "@/components/home/BranchLocations";
import HealthTools from "@/components/home/HealthTools";
import CommunityCommitment from "@/components/home/CommunityCommitment";
import BlogSection from "@/components/home/BlogSection";
import CTASection from "@/components/common/CTASection";
import About from "@/components/home/About";
import CoreValues from "@/components/home/CoreValues";
import WhyChooseUS from "@/components/home/WhyChooseUS";
import Testimonials from "@/components/home/Testimonials";
import StickyBranchButton from "@/components/home/StickyBranchButton";

export default function Home() {
  return (
    <>
      {/* <StickyBranchButton /> */}
      <Hero />
      <About />
      <Stats />
      <BranchLocations />
      <HealthTools />
      <CoreValues />
      <CommunityCommitment />
      <WhyChooseUS/>
      <BlogSection />
      <Testimonials />
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharm-C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </>
  );
}
