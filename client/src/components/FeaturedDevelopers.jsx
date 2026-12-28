import React from "react";

const developers = [
  "NBCC (India) Limited",
  "Amrapali Aspire",
  "ACE Group",
  "ATS Infrastructure",
  "Gaursons India",
  "Godrej Properties",
  "Mahagun Group",
  "Eldeco Group",
  "CRC Group",
];

export default function FeaturedDevelopers() {
  return (
    <section className="py-12 bg-white border-y border-[#e5dec9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#B8902E]">
            Featured Developers
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#143D2B] mt-1">
            Developer projects we help you explore
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {developers.map((dev, idx) => (
            <div
              key={idx}
              className="px-5 py-2.5 rounded-xl bg-[#faf8f3] border border-[#e5dec9] text-[#143D2B] font-semibold text-sm tracking-wide shadow-sm hover:border-[#C69C3D] hover:shadow transition"
            >
              {dev}
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-gray-500 mt-6 max-w-3xl mx-auto">
          Project availability is subject to current inventory and verification. Developer names identify projects that may be discussed or assisted by Home Star Housing and do not imply an exclusive partnership.
        </p>
      </div>
    </section>
  );
}
