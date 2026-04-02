import Image from "next/image";
import homeData from "@/data/home.json";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function WhyChooseUs() {
  const data = homeData.whyChooseUs;
  

  return (
    <section className="w-full py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="relative w-full rounded-[40px] overflow-hidden min-h-[400px] md:h-[550px] shadow-lg bg-gray-50">
          
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src={data.image}
              alt="Why choose us background"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
            {/* Subtle Overlay to ensure text readability if image is too bright */}
            <div className="absolute inset-0 bg-black/5" />
          </div>

          {/* Content Card Overlay */}
          <div className="relative z-10 w-full h-full flex items-center justify-center md:justify-end p-6 md:p-20">
            <div className="bg-white rounded-[32px] p-8 md:p-14 w-full max-w-[480px] shadow-2xl">
              
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#12284C] leading-tight">
                {data.title}
              </h2>

              <p className="text-gray-600 text-sm md:text-lg mb-8 leading-relaxed font-satoshi">
                {data.description}
              </p>

              <Link 
                href={{ pathname: '/about', hash: 'why-choose-us' }}
                className="inline-flex items-center gap-4 bg-[#12284C] text-white pl-7 pr-2 py-2 rounded-2xl hover:bg-[#0d1e3a] transition-all group cursor-pointer shadow-lg w-fit"
              >
                <span className="text-base font-semibold">{data.cta}</span>
                <div className="w-10 h-10 rounded-full bg-[#00A1E4] flex items-center justify-center group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}