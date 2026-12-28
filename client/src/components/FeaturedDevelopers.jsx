import React from "react";

const developers = [
  { name: "NBCC (India) Ltd.", short: "NBCC", color: "#1B365D", sub: "Navratna CPSE" },
  { name: "Amrapali Aspire", short: "AA", color: "#8B1E24", sub: "Techzone IV" },
  { name: "ACE Group", short: "ACE", color: "#143D2B", sub: "Luxury Homes" },
  { name: "ATS Infrastructure", short: "ATS", color: "#0F3D3E", sub: "Premium Living" },
  { name: "Gaursons India", short: "GAUR", color: "#B8902E", sub: "Greater Noida W" },
  { name: "Godrej Properties", short: "GP", color: "#1E5631", sub: "Trusted Brand" },
  { name: "Mahagun Group", short: "MG", color: "#4A2545", sub: "Residential" },
  { name: "Eldeco Group", short: "EL", color: "#1D4E89", sub: "Established" },
  { name: "CRC Group", short: "CRC", color: "#7C3F00", sub: "Modern Living" },
];

export default function FeaturedDevelopers() {
  const track = [...developers, ...developers];

  return (
    <section className="py-10 bg-white border-y border-[#e5dec9] overflow-hidden">
      <style>{`
        @keyframes dev-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .dev-slider-track {
          display: flex;
          width: max-content;
          animation: dev-marquee 26s linear infinite;
        }
        .dev-slider-wrap:hover .dev-slider-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#B8902E]">
          Featured Developers
        </span>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#143D2B] mt-1">
          Developer projects we help you explore
        </h2>
      </div>

      <div className="dev-slider-wrap relative w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="dev-slider-track gap-4 px-2">
          {track.map((dev, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#faf8f3] border border-[#e5dec9] shadow-sm hover:border-[#C69C3D] hover:shadow-md transition shrink-0 min-w-[205px]"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-extrabold text-xs tracking-wider shrink-0 shadow-inner"
                style={{ backgroundColor: dev.color }}
              >
                {dev.short}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#143D2B] whitespace-nowrap">
                  {dev.name}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                  {dev.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-[11px] text-gray-500 mt-5 px-4 max-w-3xl mx-auto">
        Project availability is subject to current inventory and verification. Developer names and marks identify projects that may be discussed or assisted by Home Star Housing and do not imply an exclusive partnership.
      </p>
    </section>
  );
}
