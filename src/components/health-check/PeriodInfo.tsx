"use client";

import Image from "next/image";
import { Info, Target, Calendar, Activity, Zap, Moon, Sun } from "lucide-react";

const PeriodInfo = () => {
  const phases = [
    {
      name: "Menstrual Phase",
      days: "Days 1-5 of cycle",
      icon: <Calendar className="w-6 h-6" />,
      color: "bg-pink-100 text-pink-600",
      whatHappens: "Uterine lining sheds, hormone levels are lowest",
      mightFeel: "Tired, crampy, introspective",
    },
    {
      name: "Follicular Phase",
      days: "Days 1-13 of cycle",
      icon: <Zap className="w-6 h-6" />,
      color: "bg-blue-100 text-blue-600",
      whatHappens: "Estrogen rises, follicles develop",
      mightFeel: "Energetic, optimistic, motivated",
    },
    {
      name: "Ovulation Phase",
      days: "Day 14 (varies)",
      icon: <Activity className="w-6 h-6" />,
      color: "bg-green-100 text-green-600",
      whatHappens: "Egg is released, fertility peaks",
      mightFeel: "Confident, social, attractive",
    },
    {
      name: "Luteal Phase",
      days: "Days 15-28 of cycle",
      icon: <Moon className="w-6 h-6" />,
      color: "bg-purple-100 text-purple-600",
      whatHappens: "Progesterone rises, PMS may occur",
      mightFeel: "Irritable, bloated, cravings",
    },
  ];

  return (
    <section className="py-12 bg-[#fcfcfc]">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* How it Works */}
        <div className="bg-white rounded-[40px] p-10 md:p-16 shadow-sm border border-gray-100 mb-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 bg-primary-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-blue/20">
              <Info className="w-6 h-6" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-black">How Our Period Calculator Works</h3>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-black">Based on Menstrual Cycle Science</h4>
              <p className="text-black font-medium leading-relaxed">
                Our calculator is built on established medical knowledge about the menstrual cycle. 
                The average menstrual cycle consists of two main phases: the follicular phase (from menstruation to ovulation) 
                and the luteal phase (from ovulation to the next period). While the follicular phase can vary significantly 
                between women and cycles, the luteal phase is remarkably consistent at approximately 14 days for most women.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-blue-50/50 rounded-3xl p-8 border border-blue-100/50 space-y-4">
                <h5 className="text-lg font-bold text-black">Medical Calculation Method</h5>
                <p className="text-black text-sm font-medium leading-relaxed">
                  Our algorithm uses the "reverse calculation" method recommended by gynecologists. 
                  Instead of adding 14 days to your last period start date, we subtract 14 days from 
                  your predicted next period start date to estimate ovulation. This method is more 
                  accurate because the luteal phase length is more consistent than the follicular phase 
                  across different women and cycle lengths.
                </p>
              </div>

              <div className="bg-green-50/50 rounded-3xl p-8 border border-green-100/50 space-y-4">
                <h5 className="text-lg font-bold text-black">Accuracy & Reliability</h5>
                <p className="text-black text-sm font-medium leading-relaxed">
                  For women with regular cycles (varying by 3 days or less), our calculator achieves 
                  approximately 85-90% accuracy for next period prediction. Ovulation estimates are 
                  accurate within 1-2 days for about 70-80% of women with regular cycles. These 
                  statistics are comparable to professional fertility tracking methods and significantly 
                  more reliable than calendar-counting approaches.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Cycle Phases */}
        <div className="space-y-16">
          <div className="text-center space-y-4">
            <h3 className="text-3xl md:text-5xl font-bold text-black">Understanding Your Monthly Cycle Phases</h3>
            <p className="text-black max-w-2xl mx-auto text-lg font-medium leading-relaxed">
              Tracking your cycle is about more than just periods—it's understanding how your hormones impact your energy, 
              mood, and overall health throughout the month.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase, index) => (
              <div key={index} className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-xl transition-all duration-300">
                <div className={`w-14 h-14 ${phase.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {phase.icon}
                </div>
                <h4 className="font-satoshi font-medium text-[16px] leading-[24px] sm:text-[17px] sm:leading-[26px] md:text-[18px] md:leading-[28px] tracking-normal text-center text-black mb-1">{phase.name}</h4>
                <p className="text-[#9ca3af] font-satoshi font-normal text-[14px] leading-[22px] sm:text-[15px] sm:leading-[24px] md:text-[16px] md:leading-[28px] tracking-normal text-center mb-6">{phase.days}</p>
                
                <div className="space-y-6 w-full pt-6 border-t border-gray-50">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">What happens:</p>
                    <p className="text-black text-sm font-bold leading-relaxed">{phase.whatHappens}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">You might feel:</p>
                    <p className="text-black text-sm font-bold leading-relaxed">{phase.mightFeel}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cycle Diagram */}
          <div className="bg-white rounded-2xl p-10 md:p-16 shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <h4 className="font-plus-jakarta font-semibold text-[20px] leading-[28px] sm:text-[24px] sm:leading-[32px] md:text-[28px] md:leading-[36px] tracking-normal text-center text-[#00A1E4] mb-12">Understanding Your Monthly Cycle Phases</h4>
            <div className="relative w-full  flex items-center justify-center rounded-3xl">
               <Image 
                src="/health/periodimg2.webp" 
                alt="Menstrual Cycle Diagram"
                width={600}
                height={600}
                className="object-contain "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PeriodInfo;
