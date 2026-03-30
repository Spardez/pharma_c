import React from "react";
import {  CheckCircle, HeartHandshake, Lightbulb, PersonStanding, Users } from "lucide-react";
import aboutData from "@/data/about.json";

const iconMap = {
  "check-circle": CheckCircle,
  "hand": HeartHandshake,
  "lightbulb": Lightbulb,
  "users": Users,
};

const OurStory = () => {
  const { story, features } = aboutData;

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center mb-20">
        {/* Top Icon */}
        <div className="flex justify-center mb-8">
          <PersonStanding className="w-12 h-12"/>
        </div>

        <h2 className="text-slate-900 text-3xl md:text-4xl font-semibold mb-10">
          {story.title}
        </h2>

        <div className="space-y-8">
          {story.paragraphs.map((p: string, idx: number) => (
            <p key={idx} className="text-slate-600 text-lg md:text-xl leading-relaxed mx-auto max-w-3xl">
              {p}
            </p>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto border-t border-slate-100 my-16" />

      {/* Features Row */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {features.map((item: any, idx: number) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] || CheckCircle;
          return (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#00A1E4] group-hover:text-white">
                <Icon size={32} className="text-[#00A1E4] group-hover:text-white transition-colors" />
              </div>
              <p className="text-slate-900 text-lg font-semibold">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OurStory;
