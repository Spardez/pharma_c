import React from 'react'
import peopleData from "@/data/people&culture.json";

export const PeopleDefine = () => {
    const { define,life } = peopleData;
  return (<>
    <section className='bg-[#F7F6F6]'>
    <div className='mx-auto w-full max-w-[1312px] px-4 py-16'>
        <h2 className="font-['Plus_Jakarta_Sans'] text-[30px] font-medium leading-[38px] tracking-[0%] text-center">What defines us:</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 pt-10">
        {define.map((item) => (
          <div 
            key={item.id} 
         className="flex flex-col justify-center rounded-[20px] p-8 text-white w-full max-w-[424px] h-[180px] bg-[rgba(0,160,227,1)]">
            <h3 className="mb-3 font-['Plus_Jakarta_Sans'] text-xl font-semibold leading-tight">
              {item.title}
            </h3>

            <p className="font-['Satoshi'] text-[16px] leading-relaxed opacity-90">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
    </section>


{/* Life at Pharm C */}

    <section className="relative mx-auto my-16 w-[95%] max-w-[1312px] overflow-hidden rounded-[10px]">
    
      <div className="relative aspect-[16/10] w-full md:aspect-auto md:h-[643px]">
        <img
          src={life.backgroundImage}
          alt="Life at Pharm C"
          className="w-full object-cover block"
        />
   <div 
  className="absolute inset-0 bg-[linear-gradient(7.23deg,rgba(0,0,0,0.4)_22.01%,rgba(102,102,102,0)_54.48%),linear-gradient(0deg,rgba(0,161,228,0.7),rgba(0,161,228,0.7)),linear-gradient(0deg,rgba(247,246,246,1),rgba(247,246,246,1))] mix-blend-multiply opacity-40"
></div>
      </div>
    
      {/* Text Content */}
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-14 md:pb-19 p-6 text-center text-white">
        
        <span className="mb-3 inline-block font-['Plus_Jakarta_Sans'] text-base font-semibold uppercase leading-7 tracking-[2px] opacity-90 sm:mb-4 sm:text-[20px] sm:leading-[28px]">
          {life.badge}
        </span>
    
       <h2 className="mb-4 max-w-[500px] font-['Plus_Jakarta_Sans'] text-2xl font-medium leading-tight text-white sm:mb-5 sm:text-[30px] sm:leading-[38px]">
          {life.title}
        </h2>
    
       <p className="max-w-[700px] font-['Satoshi'] text-sm font-normal leading-relaxed text-white/90 sm:text-[18px] sm:leading-[26px]">
          {life.description}
        </p>
    
      </div>
    </section>




    </>
  )
}
