import React from "react";
import Link from "next/link";
import peopleData from "@/data/people&culture.json";

export const PeopleTeam = () => {
  const { team } = peopleData;

  const renderBioText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };
  return (
    <section className="mx-auto w-full max-w-7xl px-4 md:px-6 py-10 md:py-16 flex flex-col items-start text-left">
      {/* Header Image */}
      <div className="w-full overflow-hidden rounded-2xl mb-8 md:mb-10 h-[300px] md:h-[600px]">
        <img
          src={team.backgroundImage}
          alt="People-team"
          className="w-full h-full object-cover"
        />
      </div>

      <span className="mb-3 md:mb-4 font-font-plus-jakarta text-[14px] md:text-[20px] font-semibold uppercase tracking-[1px] text-[#00A1E4]">
        {team.badge || "People & Culture Team"}
      </span>

      <h2 className="mb-4 md:mb-6 font-font-plus-jakarta text-2xl sm:text-3xl md:text-[40px] font-medium leading-tight md:leading-[48px] text-black">
        {team.title}
      </h2>

      <p className="mb-8 w-full font-satoshi text-base sm:text-lg md:text-[20px] font-normal leading-relaxed md:leading-[30px] text-black/80">
        {renderBioText(team.description)}
      </p>

      {/* LinkedIn */}
      <div className="flex items-start md:items-center gap-3 py-2 w-full">
        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-white border border-[#00A1E4] rounded-md transition-all hover:bg-blue-50 mt-1 md:mt-0">
          <Link 
            href="https://www.linkedin.com/company/pharmcae/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center justify-center w-full h-full"
          >
            <img
              src="/people&culture/linkedin-logo.svg"
              alt="linkedin logo"
              className="w-5 h-5 md:w-6 md:h-6"
            />
          </Link>
        </div>

        <span className="font-satoshi text-sm md:text-[18px] font-normal leading-relaxed text-black/70 flex-1">
          {team.smalltext}
        </span>
      </div>
    </section>
  );
};
