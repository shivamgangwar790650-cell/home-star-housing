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

export default function HeroBanner() {
  return (
    <div id="home" className="w-full">
      {/* Slim Top Announcement / Contact Strip */}
      <div className="bg-[#0e2c1f] text-emerald-100/90 text-[11px] sm:text-xs border-b border-[#C69C3D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C69C3D]" />
              Amrapali Golf Homes &amp; Kingswood, Greater Noida West
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C69C3D]" />
              10 AM – 6 PM (Tuesday Closed)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1 text-[#f3d991] font-semibold">
              <Sparkles className="w-3 h-3" /> Welcome to 2027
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

      {/* Main Luxury Hero Banner */}
      <section className="relative bg-[#143D2B] text-white overflow-hidden">
        {/* Subtle Gold Ambient Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#C69C3D]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[28rem] h-[28rem] rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(#f3d991 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Value Proposition + CTAs + Trust Stats */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.24em] uppercase text-[#f3d991] bg-white/10 border border-[#C69C3D]/40 px-3.5 py-1.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Property Sale &amp; Purchase Specialists
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.1] mt-5 tracking-tight">
                Buy better.{" "}
                <span className="text-[#f3d991]">Sell with confidence.</span>
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/85 mt-5 max-w-xl leading-relaxed">
                <span className="font-semibold text-white">
                  Home Star Housing India Pvt. Ltd.
                </span>{" "}
                specialises in verified residential resale, fresh bookings, and investment opportunities across Greater Noida West, Techzone IV, and Noida Extension.
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <a
                  href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                    "Hi, I would like to book a free property consultation with Home Star Housing."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#C69C3D] text-[#143D2B] font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-lg hover:bg-[#b58c2e] hover:shadow-xl transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book Free Consultation
                </a>

                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("buy")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/25 text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-white/15 hover:border-[#C69C3D]/60 transition"
                >
                  Explore Properties <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust Counters */}
              <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#f3d991]">
                    12+
                  </p>
                  <p className="text-[11px] sm:text-xs text-emerald-100/80 mt-0.5">
                    Projects &amp; Brochures
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#f3d991]">
                    10+
                  </p>
                  <p className="text-[11px] sm:text-xs text-emerald-100/80 mt-0.5">
                    Top Developers
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#f3d991]">
                    100%
                  </p>
                  <p className="text-[11px] sm:text-xs text-emerald-100/80 mt-0.5">
                    Verified Guidance
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: "Start Here" Interactive Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#faf8f3] text-[#143D2B] p-6 sm:p-7 shadow-2xl border-2 border-[#C69C3D]/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#B8902E]">
                    Start Here
                  </span>
                  <span className="text-[10px] font-bold bg-[#143D2B] text-[#f3d991] px-2.5 py-1 rounded-full">
                    Direct Desk
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-bold text-[#143D2B]">
                  How can we help you today?
                </h2>
                <p className="text-xs text-gray-600 mt-1">
                  Quick access to verified inventory, tools, and direct advisory support.
                </p>

                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("buy")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="w-full text-left flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#e5dec9] hover:border-[#C69C3D] hover:shadow-sm transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#143D2B]">
                        Buy or Sell Property
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Verified resale units &amp; genuine buyers
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B8902E] group-hover:translate-x-1 transition" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("emi-calculator")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="w-full text-left flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#e5dec9] hover:border-[#C69C3D] hover:shadow-sm transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center shrink-0">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#143D2B]">
                        Home Loan EMI Planner
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Calculate your monthly EMI instantly
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B8902E] group-hover:translate-x-1 transition" />
                  </button>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                      "Hi, I need complimentary guidance regarding property buying, selling, or paperwork."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full text-left flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#e5dec9] hover:border-[#C69C3D] hover:shadow-sm transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#C69C3D] text-[#143D2B] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#143D2B]">
                        Complimentary Client Support
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Chat directly with our Techzone IV desk
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B8902E] group-hover:translate-x-1 transition" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
