import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PeriodHero from "@/components/health-check/PeriodHero";
import PeriodCalculator from "@/components/health-check/PeriodCalculator";
import PeriodInfo from "@/components/health-check/PeriodInfo";
import CTASection from "@/components/common/CTASection";

const PeriodTrackerPage = () => {
  return (
    <main className="min-h-screen">
      <PeriodHero
        title="Check Your Next period"
        description="Our easy-to-use tool helps you estimate your next cycle and fertile window, enabling you to plan with confidence."
        backgroundImage="/health/periodhero.png"
      />
      
      <div className="">
        <PeriodCalculator />
      </div>

      <PeriodInfo />
      
      <CTASection 
        title="Ready for a Healthier Tomorrow?"
        description="Join thousands of satisfied customers who trust Pharma-C Pharmacy for their healthcare needs."
        buttonText="Find Branch"
        buttonLink="/branches"
      />
    </main>
  );
};

export default PeriodTrackerPage;
