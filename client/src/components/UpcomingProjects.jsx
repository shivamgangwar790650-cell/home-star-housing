import React from "react";
import {
  Building2,
  Home,
  Sparkles,
  Store,
  Briefcase,
  ArrowRight,
  MapPin,
  MessageCircle,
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

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: NBCC & Amrapali Resale */}
          <div className="group bg-white rounded-2xl border border-[#e5dec9] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#C69C3D] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center mb-4 group-hover:scale-105 transition">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#e5dec9] text-[#B8902E] mb-2.5">
                01 · Verified Resale
              </span>
              <h3 className="font-serif text-xl font-bold text-[#143D2B]">
                NBCC &amp; Amrapali Resale
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                Ready and near-possession resale units across NBCC-delivered and Amrapali societies in Greater Noida West.
              </p>
            </div>
            <a
              href={waLink(
                "Hi, I am interested in NBCC & Amrapali Resale properties with Home Star Housing."
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#143D2B] hover:bg-[#0e2c1f] text-[#f3d991] text-xs font-extrabold transition"
            >
              Enquire on WhatsApp <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 2: Residence Resale */}
          <div className="group bg-white rounded-2xl border border-[#e5dec9] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#C69C3D] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center mb-4 group-hover:scale-105 transition">
                <Home className="w-6 h-6" />
              </div>
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#e5dec9] text-[#B8902E] mb-2.5">
                02 · Ready to Move
              </span>
              <h3 className="font-serif text-xl font-bold text-[#143D2B]">
                Residence Resale
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                Handpicked 2 BHK, 3 BHK, and 4 BHK resale apartments with transparent pricing and smooth transfer support.
              </p>
            </div>
            <a
              href={waLink(
                "Hi, I am looking for Residence Resale apartments with Home Star Housing."
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#143D2B] hover:bg-[#0e2c1f] text-[#f3d991] text-xs font-extrabold transition"
            >
              Explore Resale Homes <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 3: Residence New Launch (with 4 sub-zones inside) */}
          <div className="group bg-[#143D2B] text-white rounded-2xl border-2 border-[#C69C3D]/70 p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between md:col-span-2 lg:col-span-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#C69C3D] text-[#143D2B] flex items-center justify-center mb-4 group-hover:scale-105 transition">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 border border-[#C69C3D]/50 text-[#f3d991] mb-2.5">
                03 · Fresh Bookings
              </span>
              <h3 className="font-serif text-xl font-bold text-white">
                Residence New Launch
              </h3>
              <p className="text-xs text-emerald-100/85 mt-1.5 leading-relaxed">
                Select your preferred corridor for pre-launch pricing and floor plans:
              </p>

              {/* 4 Sub-Locations inside Card 3 */}
              <div className="mt-4 grid grid-cols-1 gap-2">
                {ZONES.map((zone) => (
                  <a
                    key={zone.label}
                    href={waLink(
                      `Hi, I want details for Residence New Launch projects in ${zone.query}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/10 hover:bg-[#C69C3D] hover:text-[#143D2B] border border-white/15 text-xs font-bold transition"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#f3d991] shrink-0" />
                      {zone.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Card 4: Commercial New Launch */}
          <div className="group bg-white rounded-2xl border border-[#e5dec9] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#C69C3D] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center mb-4 group-hover:scale-105 transition">
                <Store className="w-6 h-6" />
              </div>
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#e5dec9] text-[#B8902E] mb-2.5">
                04 · High ROI
              </span>
              <h3 className="font-serif text-xl font-bold text-[#143D2B]">
                Commercial New Launch
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                High-street retail shops, food courts, and IT/office spaces in prime upcoming commercial hubs.
              </p>
            </div>
            <a
              href={waLink(
                "Hi, I am interested in Commercial New Launch investment options with Home Star Housing."
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#143D2B] hover:bg-[#0e2c1f] text-[#f3d991] text-xs font-extrabold transition"
            >
              Get Commercial Plans <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 5: Commercial Resale */}
          <div className="group bg-white rounded-2xl border border-[#e5dec9] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#C69C3D] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center mb-4 group-hover:scale-105 transition">
                <Briefcase className="w-6 h-6" />
              </div>
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#e5dec9] text-[#B8902E] mb-2.5">
                05 · Pre-Leased &amp; Resale
              </span>
              <h3 className="font-serif text-xl font-bold text-[#143D2B]">
                Commercial Resale
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                Ready shops, pre-leased commercial assets, and office spaces with immediate rental yield potential.
              </p>
            </div>
            <a
              href={waLink(
                "Hi, I am interested in Commercial Resale / pre-leased properties with Home Star Housing."
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#143D2B] hover:bg-[#0e2c1f] text-[#f3d991] text-xs font-extrabold transition"
            >
              View Resale Options <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
