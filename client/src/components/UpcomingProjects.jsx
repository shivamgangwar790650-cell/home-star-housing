import React from "react";
import {
  Building2,
  Home,
  Sparkles,
  Store,
  Briefcase,
  ArrowRight,
  MapPin,
} from "lucide-react";

const WHATSAPP_NUM = "918178799197";

const ZONES = [
  { label: "(I) Yamuna Expressway", query: "Yamuna Expressway" },
  { label: "(II) Greater Noida", query: "Greater Noida" },
  { label: "(III) Greater Noida West", query: "Greater Noida West" },
  { label: "(IV) Central Noida", query: "Central Noida" },
];

const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(text)}`;

const CARDS = [
  {
    step: "01",
    badge: "Verified Resale",
    title: "NBCC & Amrapali Resale",
    desc: "Ready and near-possession resale units across NBCC-delivered and Amrapali societies.",
    icon: Building2,
    cta: "Enquire Now",
    waText:
      "Hi, I am interested in NBCC & Amrapali Resale properties with Home Star Housing.",
  },
  {
    step: "02",
    badge: "Ready to Move",
    title: "Residence Resale",
    desc: "Handpicked 2, 3 & 4 BHK resale apartments with transparent pricing and smooth transfer.",
    icon: Home,
    cta: "Explore Resale",
    waText:
      "Hi, I am looking for Residence Resale apartments with Home Star Housing.",
  },
  {
    step: "03",
    badge: "Fresh Bookings",
    title: "Residence New Launch",
    desc: "",
    icon: Sparkles,
    cta: "All New Launches",
    waText:
      "Hi, I want details for Residence New Launch projects with Home Star Housing.",
    zones: ZONES,
  },
  {
    step: "04",
    badge: "High ROI",
    title: "Commercial New Launch",
    desc: "High-street retail shops, food courts, and office spaces in upcoming commercial hubs.",
    icon: Store,
    cta: "Get Plans",
    waText:
      "Hi, I am interested in Commercial New Launch investment options with Home Star Housing.",
  },
  {
    step: "05",
    badge: "Pre-Leased & Resale",
    title: "Commercial Resale",
    desc: "Ready shops, pre-leased commercial assets, and offices with immediate rental yield.",
    icon: Briefcase,
    cta: "View Options",
    waText:
      "Hi, I am interested in Commercial Resale / pre-leased properties with Home Star Housing.",
  },
];

export default function UpcomingProjects() {
  return (
    <section
      id="projects"
      className="bg-[#FAF8F3] border-y border-[#e5dec9] py-14 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#B8902E] mb-2">
            Explore Categories
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143D2B]">
            Upcoming &amp; Featured Segments
          </h2>
          <p className="text-sm text-gray-600 mt-2.5">
            Select a category to view verified options and book a free site visit with Home Star Housing.
          </p>
        </div>

        {/* 5 Equal-Size, Same-Theme Cards */}
                {/* NBCC & Amrapali Featured Partner Societies Strip */}
        <div className="mb-10 bg-white border border-[#e5dec9] rounded-2xl p-5 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-[#e5dec9]/70">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B8902E]">
                Verified Project Partners
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#143D2B]">
                NBCC &amp; Amrapali Resale Societies
              </h3>
            </div>
            <span className="text-xs font-semibold text-gray-500">
              Greater Noida West · Noida Extension
            </span>
          </div>
          <div className="rounded-xl overflow-hidden border border-[#e5dec9]/60 bg-white">
            <img
              src="/nbcc-amrapali-logos.jpg"
              alt="NBCC, Amrapali Verona Heights, Amrapali Golf Homes, Aspire Leisure Park by Gaurs, Eternia, Aspire"
              className="w-full h-auto max-h-80 object-contain mx-auto block"
            />
          </div>
        </div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.step}
                className="group h-full bg-white rounded-2xl border border-[#e5dec9] p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#C69C3D] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center group-hover:scale-105 transition">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#e5dec9] text-[#B8902E]">
                      {card.step}
                    </span>
                  </div>

                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#B8902E] mb-1">
                    {card.badge}
                  </p>
                  <h3 className="font-serif text-[17px] font-bold text-[#143D2B] leading-snug min-h-[46px]">
                    {card.title}
                  </h3>

                  {card.zones ? (
                    <div className="mt-3 space-y-1.5">
                      {card.zones.map((zone) => (
                        <a
                          key={zone.label}
                          href={waLink(
                            `Hi, I want details for Residence New Launch projects in ${zone.query}.`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#FAF8F3] hover:bg-[#143D2B] text-[#143D2B] hover:text-[#f3d991] border border-[#e5dec9] hover:border-[#143D2B] text-[11px] font-bold transition"
                        >
                          <span className="inline-flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-[#B8902E] shrink-0" />
                            <span className="truncate">{zone.label}</span>
                          </span>
                          <ArrowRight className="w-3 h-3 shrink-0 ml-1" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                      {card.desc}
                    </p>
                  )}
                </div>

                <a
                  href={waLink(card.waText)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl bg-[#143D2B] hover:bg-[#0e2c1f] text-[#f3d991] text-xs font-extrabold transition"
                >
                  {card.cta} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
