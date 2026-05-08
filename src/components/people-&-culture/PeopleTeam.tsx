import React from "react";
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
    <section className="mx-auto w-[95%] max-w-[1312px] py-16 flex flex-col items-start text-left">
      {/* Header Image */}
      <div className="w-full overflow-hidden rounded-[20px] mb-10">
        <img
          src={team.backgroundImage}
          alt="People-team"
          className="w-full h-auto object-cover"
        />
      </div>

      <span className="mb-4 font-['Plus_Jakarta_Sans'] text-sm font-semibold uppercase tracking-[1px] text-[#00A1E4]">
        {team.badge || "People & Culture Team"}
      </span>

      <h2 className="mb-6 font-['Plus_Jakarta_Sans'] text-[24px] md:text-[30px] font-medium leading-[38px] text-[#000000]">
        {team.title}
      </h2>

      <p className="mb-8 w-full font-['Satoshi'] text-[16px] sm:text-[18px] font-normal leading-[26px] text-[#000000]">
        {renderBioText(team.description)}
      </p>

      {/* LinkedIn */}
      <div className="flex sm:flex-row items-center gap-2 sm:gap-3 py-2">
        <div className="flex items-center justify-center w-8 h-8 sm:w-6 sm:h-6 bg-[#white] border-[1px] border-[rgba(0,161,228,1)] rounded-[4px]">
          <a href="#">
            <img
              src="/people&culture/linkedin-logo.svg"
              alt="linkedin logo"
              className="w-5 h-5"
            />
          </a>
        </div>

        <span className="font-['Satoshi'] text-xs text-left sm:text-[16px] font-400 leading-[24px] text-[rgba(rgba(0, 0, 0, 1))]">
          {team.smalltext}
        </span>
      </div>
    </section>
  );
};
