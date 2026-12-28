import React, { useState } from "react";

const developers = [
  { name: "NBCC (India) Ltd.", logo: "/logos/nbcc.png" },
  { name: "ACE Group", logo: "/logos/ace.png" },
  { name: "ATS Infrastructure", logo: "/logos/ats.png" },
  { name: "Godrej Properties", logo: "/logos/godrej.png" },
  { name: "M3M India", logo: "/logos/m3m.png" },
  { name: "Eldeco Group", logo: "/logos/eldeco.png" },
  { name: "CRC Group", logo: "/logos/crc.png" },
  { name: "Max Estates", logo: "/logos/max-estates.png" },
  { name: "Mahagun Group", logo: "/logos/mahagun.png" },
  { name: "Gaursons India", logo: "/logos/gaursons.png" },
];

function LogoCard({ dev }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      title={dev.name}
      className="flex flex-col items-center justify-center bg-white border border-[#e5dec9] rounded-2xl px-6 py-4 min-w-[185px] sm:min-w-[205px] h-[96px] shadow-sm hover:border-[#C69C3D] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 shrink-0"
    >
      {!imgFailed ? (
        <img
          src={dev.logo}
          alt={`${dev.name} logo`}
          onError={() => setImgFailed(true)}
          className="max-h-[52px] w-auto max-w-[155px] object-contain"
        />
      ) : (
        <span className="text-sm font-bold text-[#143D2B] text-center">
          {dev.name}
        </span>
      )}
      <span className="text-[10px] font-semibold text-gray-500 mt-1.5 tracking-wide whitespace-nowrap">
        {dev.name}
      </span>
    </div>
  );
}

export default function FeaturedDevelopers() {
  const track = [...developers, ...developers];

  return (
    <section className="py-12 bg-[#faf8f3] border-y border-[#e5dec9] overflow-hidden">
      <style>{`
        @keyframes dev-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .dev-slider-track {
          display: flex;
          width: max-content;
          animation: dev-marquee 30s linear infinite;
          will-change: transform;
        }
        .dev-slider-wrap:hover .dev-slider-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7 text-center">
        <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#B8902E]">
          Featured Developers
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#143D2B] mt-1">
          Developer projects we can help you explore
        </h2>
      </div>

      <div className="dev-slider-wrap relative w-full overflow-hidden">
        {/* Left & right soft fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-[#faf8f3] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-[#faf8f3] to-transparent z-10" />

        <div className="dev-slider-track gap-4 sm:gap-5 px-3 py-1">
          {track.map((dev, idx) => (
            <LogoCard key={idx} dev={dev} />
          ))}
        </div>
      </div>

      <p className="text-center text-[11px] text-gray-500 mt-6 px-4 max-w-3xl mx-auto">
        Project availability is subject to current inventory and verification. Developer names and logos identify projects that may be discussed or assisted by Home Star Housing and do not imply an exclusive partnership.
      </p>
    </section>
  );
}
