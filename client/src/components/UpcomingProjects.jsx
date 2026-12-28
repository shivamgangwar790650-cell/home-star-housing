import React from "react";
import { Sparkles, ArrowUpRight, MapPin } from "lucide-react";

const WHATSAPP_NUM = "918178799197";

const upcoming = [
  {
    code: "01",
    badge: "EOI Open",
    title: "Techzone IV New Launch",
    location: "Greater Noida West",
    type: "2, 3 & 4 BHK Luxury Residences",
    note: "Early bird pricing and priority unit selection available.",
  },
  {
    code: "02",
    badge: "Register Interest",
    title: "Noida Extension Commercial",
    location: "130m Wide Road, Greater Noida West",
    type: "Retail Shops & Office Spaces",
    note: "High-footfall investment options near upcoming metro.",
  },
  {
    code: "03",
    badge: "Coming Soon",
    title: "Home Star Priority Resale",
    location: "Techzone IV & Sector 4",
    type: "Verified NBCC & Ready Flats",
    note: "Get direct alerts before units go live on the marketplace.",
  },
];

export default function UpcomingProjects() {
  return (
    <section id="upcoming" className="py-16 bg-white border-t border-[#e5dec9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] uppercase text-[#B8902E]">
              <Sparkles className="w-3.5 h-3.5" /> Upcoming Projects
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143D2B] mt-2">
              Be first to know what's launching
            </h2>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent("Hi, please share updates about upcoming projects in Greater Noida West.")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#143D2B] border border-[#C69C3D] px-4 py-2 rounded-xl hover:bg-[#C69C3D]/10 transition w-fit"
          >
            Ask about upcoming projects <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcoming.map((item) => (
            <div
              key={item.code}
              className="rounded-2xl bg-[#faf8f3] border border-[#e5dec9] p-6 flex flex-col justify-between hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-[#B8902E] tracking-widest">
                    {item.code}
                  </span>
                  <span className="text-[11px] font-bold bg-[#143D2B] text-[#f3d991] px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#143D2B]">{item.title}</h3>
                <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C69C3D]" /> {item.location}
                </p>
                <p className="text-sm font-semibold text-[#143D2B] mt-4">
                  {item.type}
                </p>
                <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                  {item.note}
                </p>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(`Hi, please share updates and pricing for ${item.title} (${item.location}).`)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 w-full bg-[#143D2B] text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#0e2c1f] transition"
              >
                Ask for updates on WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
