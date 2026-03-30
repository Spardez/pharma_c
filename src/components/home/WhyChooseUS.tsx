import Image from "next/image";
import homeData from "@/data/home.json";
import { ArrowRight } from "lucide-react";

export default function WhyChooseUs() {
  const data = homeData.whyChooseUs;

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-10 py-10">
      <div className="relative rounded-3xl overflow-hidden h-[350px] md:h-[500px]">
        
        {/* Background Image */}
        <Image
          src={data.image}
          alt="Why choose us"
          fill
          className="object-cover"
        />


        {/* Content Card */}
        <div className="absolute inset-0 flex items-center justify-center md:justify-end px-4 md:px-16">
          <div className="bg-white/95 md:bg-white/90 rounded-2xl p-6 md:p-8 w-full max-w-sm md:max-w-md shadow-xl text-center md:text-left">
            
            <h2 className="text-xl md:text-3xl font-semibold mb-3">
              {data.title}
            </h2>

            <p className="text-gray-600 text-xs md:text-base mb-6">
              {data.description}
            </p>

            <button className="flex items-center gap-2 bg-blue-900 text-white px-5 py-2.5 rounded-lg text-sm hover:bg-blue-800 transition mx-auto md:mx-0">
              {data.cta}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}