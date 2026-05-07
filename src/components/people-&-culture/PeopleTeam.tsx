import React from 'react';
import peopleData from "@/data/people&culture.json";

export const PeopleTeam = () => {
  const { team } = peopleData;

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

      <h2 className="mb-6 font-['Plus_Jakarta_Sans'] text-[24px] md:text-[30px] font-medium leading-[38px] text-[#1D1D1D]">
        {team.title}
      </h2>

      <p className="mb-8 max-w-[1000px] font-['Satoshi'] text-[16px] md:text-[18px] font-normal leading-[28px] text-[#4A4A4A]">
        {team.description}
      </p>

      {/* LinkedIn */}
      <div className="flex items-center gap-3 py-2">
        <div className="flex items-center justify-center w-6 h-6 bg-[#00A1E4] rounded-[4px]">
            <img src="" alt="linkedin logo" className='w-full'/>
        </div>
      
        <span className="font-['Satoshi'] text-[16px] font-normal leading-[24px] text-[#1D1D1D]">
          {team.smalltext}
        </span>
      </div>

    </section>
  );
};