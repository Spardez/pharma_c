import React from "react";
import peopleData from "@/data/people&culture.json";

export const PeopleDefine = () => {
  const { define } = peopleData;
  return (
      <section className="bg-[#F7F6F6]">
        <div className="mx-auto w-full max-w-7xl px-4 py-16">
          <h2 className="font-font-plus-jakarta text-[30px] font-medium leading-[38px] text-center">
            {define.title}
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 pt-10">
            {define.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-center rounded-2xl p-8 text-white w-full bg-[#00A0E3]"
              >
                <h3 className="mb-3 font-font-plus-jakarta text-xl font-semibold leading-tight">
                  {item.title}
                </h3>

                <p className="font-satoshi text-[16px] leading-relaxed opacity-90">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
};
