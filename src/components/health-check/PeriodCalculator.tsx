"use client";

import { useState, useMemo } from "react";
import { Calendar, Droplet, ChevronLeft, ChevronRight, Info, CalendarDays, ArrowRight } from "lucide-react";
import { format, addDays, subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isWithinInterval, startOfToday, getMonth, getYear, addMonths, subMonths } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

const Activity = ({ className, rotate }: { className?: string; rotate?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} ${rotate ? `transform rotate-${rotate}` : ""}`}
  >
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

const PeriodCalculator = () => {
  const [lastDate, setLastDate] = useState<string>(format(new Date(), "yyyy-MM-dd"));
  const [periodLength, setPeriodLength] = useState<number>(5);
  const [cycleLength, setCycleLength] = useState<number>(30);
  const [viewDate, setViewDate] = useState<Date>(new Date());
  const [showResults, setShowResults] = useState(false);

  const today = startOfToday();

  // Calculations
  const predictions = useMemo(() => {
    const start = new Date(lastDate);
    
    // Next period
    const nextPeriodStart = addDays(start, cycleLength);
    const nextPeriodEnd = addDays(nextPeriodStart, periodLength - 1);
    
    // Ovulation (usually cycleLength - 14 days)
    const ovulationDay = addDays(start, cycleLength - 14);
    
    // Fertile window (6-day span including Ovulation Day and 5 days leading up to it)
    const fertileStart = subDays(ovulationDay, 5);
    const fertileEnd = ovulationDay;

    return {
      nextPeriodStart,
      nextPeriodEnd,
      ovulationDay,
      fertileStart,
      fertileEnd
    };
  }, [lastDate, cycleLength, periodLength]);

  const daysInMonth = useMemo(() => {
    const start = startOfMonth(viewDate);
    const end = endOfMonth(viewDate);
    return eachDayOfInterval({ start, end });
  }, [viewDate]);

  const getDayType = (day: Date) => {
    const startDate = new Date(lastDate);
    
    // Check several cycles forward to provide a continuous calendar view
    for (let i = 0; i < 12; i++) {
      const cycleStart = addDays(startDate, i * cycleLength);
      const cycleEnd = addDays(cycleStart, periodLength - 1);
      
      const ovulation = addDays(cycleStart, cycleLength - 14);
      const fertileStart = subDays(ovulation, 5);
      const fertileEnd = ovulation;

      if (isWithinInterval(day, { start: cycleStart, end: cycleEnd })) return "period";
      if (isSameDay(day, ovulation)) return "ovulation";
      if (isWithinInterval(day, { start: fertileStart, end: fertileEnd })) return "fertile";
      
      // If we've passed the day in our cycle calculation, no need to check further
      if (day < cycleStart) break;
    }

    return null;
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <h2 className="font-plus-jakarta font-medium text-[32px] leading-[38px] sm:text-[36px] sm:leading-[44px] md:text-[38px] md:leading-[46px] lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-black mb-4">
            Free Period Calculator – Accurate, Private & Mobile-Friendly
          </h2>
          <p className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal text-center">
            Our advanced period calculator provides instant, accurate predictions for your menstrual cycle.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden"
        >
          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 bg-primary-blue rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary-blue/20">
                <CalendarDays className="w-7 h-7" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold text-primary-navy">Period Calculator</h3>
                <p className="text-primary-blue text-sm font-bold flex items-center gap-1">
                  <Droplet className="w-3 h-3 fill-current" />
                  Predict your next period
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Last Period Date */}
              <div className="space-y-2 text-left">
                <label className="flex items-center gap-2 text-sm font-bold text-primary-navy px-1">
                  <Calendar className="w-4 h-4 text-primary-blue" />
                  First day of your last period
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={lastDate}
                    onChange={(e) => setLastDate(e.target.value)}
                    className="w-full bg-[#f8f9fa] border-none rounded-xl p-4 text-primary-navy placeholder:text-gray-400 focus:ring-2 focus:ring-primary-blue transition-all"
                  />
                </div>
              </div>

              {/* Period Length */}
              <div className="space-y-2 text-left">
                <label className="flex items-center gap-2 text-sm font-bold text-primary-navy px-1">
                  <Activity className="w-4 h-4 text-primary-blue rotate-90" />
                  Period Length (days)
                </label>
                <select
                  value={periodLength}
                  onChange={(e) => setPeriodLength(Number(e.target.value))}
                  className="w-full bg-[#f8f9fa] border-none rounded-xl p-4 text-primary-navy focus:ring-2 focus:ring-primary-blue transition-all appearance-none cursor-pointer"
                >
                  {[2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>

              {/* Cycle Length */}
              <div className="space-y-2 text-left">
                <label className="flex items-center gap-2 text-sm font-bold text-primary-navy px-1">
                  <Activity className="w-4 h-4 text-primary-blue" />
                  Cycle Length (days)
                </label>
                <select
                  value={cycleLength}
                  onChange={(e) => setCycleLength(Number(e.target.value))}
                  className="w-full bg-[#f8f9fa] border-none rounded-xl p-4 text-primary-navy focus:ring-2 focus:ring-primary-blue transition-all appearance-none cursor-pointer"
                >
                  {Array.from({ length: 25 }, (_, i) => i + 20).map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="pt-4 flex justify-center">
              <button
                onClick={() => setShowResults(true)}
                className="bg-primary-navy text-white py-4 px-8 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#1a2b4d] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed group shadow-xl shadow-primary-navy/20"
              >
                <Droplet className="w-5 h-5 fill-current" />
                See Next Cycle
                <div className="bg-primary-blue rounded-full p-1 ml-1">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {showResults && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-12 pt-12 border-t border-gray-100 space-y-12"
                >
                  {/* Calendar View */}
                  <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                      <button onClick={() => setViewDate(subMonths(viewDate, 1))} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <ChevronLeft className="w-5 h-5 text-gray-600" />
                      </button>
                      <h4 className="text-xl font-bold text-primary-navy capitalize">
                        {format(viewDate, "MMMM yyyy")}
                      </h4>
                      <button onClick={() => setViewDate(addMonths(viewDate, 1))} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <ChevronRight className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 md:gap-4 mb-4">
                      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                        <div key={day} className="text-center text-xs font-bold text-gray-400 uppercase py-2">
                          {day}
                        </div>
                      ))}
                      {/* Placeholder for empty cells */}
                      {Array.from({ length: startOfMonth(viewDate).getDay() }).map((_, i) => (
                        <div key={`empty-${i}`} />
                      ))}
                      {daysInMonth.map(day => {
                        const type = getDayType(day);
                        const isToday = isSameDay(day, today);
                        return (
                          <div
                            key={day.toISOString()}
                            className={`
                              relative aspect-square flex items-center justify-center rounded-xl text-sm font-bold transition-all
                              ${isToday ? "border-2 border-pink-400" : ""}
                              ${type === "period" ? "bg-pink-100 text-pink-600" : ""}
                              ${type === "ovulation" ? "bg-green-100 text-green-600" : ""}
                              ${type === "fertile" ? "bg-blue-100 text-blue-600" : ""}
                              ${!type ? "text-primary-navy hover:bg-gray-50" : ""}
                            `}
                          >
                            {format(day, "d")}
                            {isToday && (
                              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-pink-400 rounded-full" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Legend */}
                    <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-gray-50 mt-8">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-pink-100" />
                        <span className="text-xs font-bold text-black uppercase">Period Day</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-100" />
                        <span className="text-xs font-bold text-black uppercase">Ovulation Day</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-100" />
                        <span className="text-xs font-bold text-black uppercase">Fertile Days</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full border-2 border-pink-400" />
                        <span className="text-xs font-bold text-black uppercase">Today</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-pink-50/50 rounded-3xl p-8 border border-pink-100/50 space-y-4">
                      <h4 className="text-lg font-bold text-pink-600">Next Period</h4>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-black uppercase">Start</p>
                        <p className="text-xl font-bold text-primary-navy">{format(predictions.nextPeriodStart, "EEEE, MMMM d, yyyy")}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-black uppercase">Duration</p>
                        <p className="text-xl font-bold text-primary-navy">{periodLength} days</p>
                      </div>
                    </div>

                    <div className="bg-blue-50/50 rounded-3xl p-8 border border-blue-100/50 space-y-4">
                      <h4 className="text-lg font-bold text-blue-600">Next Ovulation & Fertility</h4>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-black uppercase">Ovulation</p>
                        <p className="text-xl font-bold text-primary-navy">{format(predictions.ovulationDay, "EEEE, MMMM d, yyyy")}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-black uppercase">Fertile Window</p>
                        <p className="text-xl font-bold text-primary-navy">
                          {format(predictions.fertileStart, "MMMM d")} - {format(predictions.fertileEnd, "MMMM d, yyyy")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-black text-sm italic text-left leading-relaxed">
                    If your cycle changes a lot (comes very early, very late, or sometimes skips), this prediction might not line up perfectly. 
                    That's extremely common and not your fault. If it keeps happening, checking in with a clinician can help rule out things like hormone imbalances or stress.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Simple Activity icon replacement for Droplet logic
export default PeriodCalculator;

