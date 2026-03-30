import ServiceHero from "@/components/services/ServiceHero";
import ServiceGrid from "@/components/services/ServiceGrid";
import ServiceStats from "@/components/services/ServiceStats";
import CTASection from "@/components/home/CTASection";

export default function ServicesPage() {
  return (
    <>
      <ServiceHero />
      <ServiceGrid />
      <ServiceStats />
      <CTASection />
    </>
  );
}
