import ServiceHero from "@/components/services/ServiceHero";
import ServiceGrid from "@/components/services/ServiceGrid";
import ServiceStats from "@/components/services/ServiceStats";
import CTASection from "@/components/common/CTASection";

export default function ServicesPage() {
  return (
    <>
      <ServiceHero />
      <ServiceGrid />
      <ServiceStats />
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharm-C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </>
  );
}
