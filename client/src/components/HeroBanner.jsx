import React from "react";
import {
  Phone,
  MessageCircle,
  ArrowRight,
  Building2,
  Calculator,
  ShieldCheck,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";

const WHATSAPP_NUM = "918178799197";

const tickerItems = [
  "HOME STAR HOUSING INDIA PVT. LTD. · Greater Noida West",
  "Verified Resale & Fresh Bookings · Techzone IV & Sector 4",
  "Complimentary File & Documentation Guidance",
  "Direct Buyer–Seller Coordination · +91 81787 99197",
];

export default function HeroBanner() {
  const tickerTrack = [...tickerItems, ...tickerItems];

  return (
    <div id="home" className="w-full">
      <style>{`
        @keyframes hsh-ticker {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .hsh-ticker-track {
          display: flex;
          width: max-content;
          animation: hsh-ticker 28s linear infinite;
        }
        .hsh-ticker-wrap:hover .hsh-ticker-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. Top Info Bar */}
      <div className="bg-[#0e2c1f] text-emerald-100/90 text-[11px] sm:text-xs border-b border-[#C69C3D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C69C3D]" />
              B-2, 002 Amrapali Golf Homes &amp; Kingswood, Sector 4, Greater Noida West
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C69C3D]" />
              10 AM – 6 PM (Tuesday Closed)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1 text-[#f3d991] font-semibold">
              <Sparkles className="w-3 h-3" /> Welcome 2027
            </span>
            <a
              href="tel:+918178799197"
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#f3d991] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#C69C3D]" />
              +91 81787 99197
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Hero Section (EMG exact layout proportions) */}
      <section className="relative bg-[#143D2B] text-white overflow-hidden">
        <div className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#C69C3D]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[26rem] h-[26rem] rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-[#f3d991] bg-white/10 border border-[#C69C3D]/40 px-3.5 py-1.5 rounded-full mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Happy New Year 2027 — Home Star Housing
              </div>

              <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#C69C3D]">
                Property Sale &amp; Purchase Specialists
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] mt-2">
                Buy better.
                <br />
                <span className="text-[#f3d991]">Sell with confidence.</span>
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/85 mt-4 max-w-xl leading-relaxed">
                Home Star Housing specialises in property sale, purchase, resale, fresh bookings and investment opportunities across Greater Noida West and Noida Extension.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                    "Hi, I would like to book a free property consultation with Home Star Housing."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#C69C3D] text-[#143D2B] font-extrabold text-sm px-6 py-3 rounded-xl shadow-md hover:bg-[#b58c2e] transition"
                >
                  Book free consultation
                </a>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("buy")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/25 text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-white/15 transition"
                >
                  Explore properties <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-9 pt-7 border-t border-white/15 grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#f3d991]">
                    12+
                  </p>
                  <p className="text-[11px] sm:text-xs text-emerald-100/80 mt-0.5">
                    Projects covered
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#f3d991]">
                    10+
                  </p>
                  <p className="text-[11px] sm:text-xs text-emerald-100/80 mt-0.5">
                    Top developers
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#f3d991]">
                    100%
                  </p>
                  <p className="text-[11px] sm:text-xs text-emerald-100/80 mt-0.5">
                    Verified guidance
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: START HERE Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#faf8f3] text-[#143D2B] p-6 sm:p-7 shadow-2xl border-2 border-[#C69C3D]/50">
                <span className="text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#B8902E]">
                  Start Here
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#143D2B] mt-1">
                  How can we help?
                </h2>

                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("buy")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="w-full text-left flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#e5dec9] hover:border-[#C69C3D] transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#143D2B]">
                        Buy or sell property
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Property options &amp; genuine buyers
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B8902E] group-hover:translate-x-1 transition" />
                  </button>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                      "Hi, I need complimentary client support regarding property paperwork or resale."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full text-left flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#e5dec9] hover:border-[#C69C3D] transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#C69C3D] text-[#143D2B] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#143D2B]">
                        Complimentary client support
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Helpful guidance with no separate charge
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B8902E] group-hover:translate-x-1 transition" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("emi-calculator")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="w-full text-left flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#e5dec9] hover:border-[#C69C3D] transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center shrink-0">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#143D2B]">
                        Home loan EMI planner
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Calculate your monthly EMI instantly
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B8902E] group-hover:translate-x-1 transition" />
                  </button>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                    "Hi, I want to connect with Home Star Housing on WhatsApp."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 w-full bg-[#143D2B] text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#0e2c1f] transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#f3d991]" />
                  WhatsApp Direct Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Thin Bottom Ticker Strip (EMG Partner Strip equivalent) */}
      <div className="hsh-ticker-wrap bg-[#0e2c1f] border-y border-[#C69C3D]/30 py-2.5 overflow-hidden">
        <div className="hsh-ticker-track gap-10">
          {tickerTrack.map((item, idx) => (
            <span
              key={idx}
              className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#f3d991] whitespace-nowrap inline-flex items-center gap-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C69C3D]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
