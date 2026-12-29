import React from "react";
import {
  ShieldCheck,
  Building2,
  Handshake,
  FileCheck2,
  ArrowRight,
  Compass,
  MapPin,
  SearchCheck,
  KeyRound,
} from "lucide-react";

const WHATSAPP_NUM = "918178799197";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Verified Inventory Only",
    desc: "Every shortlisted unit across Amrapali, NBCC, and leading societies is screened for clear ownership, location value, and realistic pricing.",
  },
  {
    icon: Handshake,
    title: "Direct Buyer–Seller Alignment",
    desc: "We keep negotiations grounded and transparent so both families and investors move forward with clarity and confidence.",
  },
  {
    icon: Building2,
    title: "Greater Noida West Focus",
    desc: "Deep local insight across Techzone IV, Sector 4, and the 130m Link Road corridor helps you spot value before the market shifts.",
  },
  {
    icon: FileCheck2,
    title: "Complimentary Paperwork Support",
    desc: "From transfer checklists to society and NBCC coordination, our desk guides you through each formality without surprise advisory charges.",
  },
];

const steps = [
  {
    num: "01",
    icon: Compass,
    title: "Requirement Mapping",
    desc: "Share your budget, preferred tower, unit size, or resale goal with our advisory desk.",
  },
  {
    num: "02",
    icon: SearchCheck,
    title: "Curated Shortlisting",
    desc: "Receive verified options with brochure PDFs, rate comparisons, and scheduled site visits.",
  },
  {
    num: "03",
    icon: Handshake,
    title: "Deal & Price Alignment",
    desc: "Structured discussions between buyer and seller to lock fair market terms smoothly.",
  },
  {
    num: "04",
    icon: KeyRound,
    title: "Transfer & Handover",
    desc: "Step-by-step coordination on documentation, registry preparation, and final possession.",
  },
];

export default function AboutHomeStar() {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white border-t border-[#e5dec9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Two-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Story + Pillars */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.24em] uppercase text-[#B8902E]">
              <span className="w-8 h-[2px] bg-[#C69C3D]" />
              About Home Star Housing
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#143D2B] leading-tight mt-3">
              Real estate guidance built on clarity, not guesswork.
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mt-4">
              Headquartered at Amrapali Golf Homes &amp; Kingswood in Greater Noida West,{" "}
              <span className="font-semibold text-[#143D2B]">
                Home Star Housing India Pvt. Ltd.
              </span>{" "}
              specialises in residential resale, fresh bookings, and long-term property investments across Techzone IV and neighbouring corridors. Whether you are buying your family home or exiting an investment, our desk replaces cluttered broker calls with verified options and structured execution.
            </p>

            {/* 2x2 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#faf8f3] border border-[#e5dec9] p-4 hover:border-[#C69C3D] transition"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-[#143D2B]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Signature Brand Promise Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-[#143D2B] text-white p-6 sm:p-7 border-2 border-[#C69C3D]/40 shadow-xl overflow-hidden flex flex-col justify-between h-full">
              <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#C69C3D]/15 blur-2xl" />

              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#f3d991]">
                The Home Star Promise
              </span>

              <blockquote className="font-serif text-xl sm:text-2xl leading-snug text-white mt-4">
                “A good property decision should feel calm, informed, and transparent from your very first visit to the day keys change hands.”
              </blockquote>

              {/* Executive Portrait */}
              <div className="mt-6 rounded-2xl overflow-hidden border-2 border-[#C69C3D]/50 shadow-lg bg-[#0e2c1f]">
                <img
                  src="/hitesh-mittal.png"
                  alt="Hitesh Mittal — Founder & Director, Home Star Housing"
                  className="w-full h-72 sm:h-80 object-cover object-top block"
                />
              </div>

              <div className="mt-5 pt-5 border-t border-white/15 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#f3d991]">
                    Hitesh Mittal
                  </p>
                  <p className="text-[11px] text-emerald-100/80">
                    Founder &amp; Director · Home Star Housing India Pvt. Ltd.
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#C69C3D]/20 border border-[#C69C3D]/50 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#f3d991]" />
                </div>
              </div>

              {/* Compact Stats Strip */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="rounded-2xl bg-white/10 border border-white/10 p-3.5">
                  <p className="text-2xl font-extrabold text-[#f3d991]">12+</p>
                  <p className="text-[11px] text-emerald-100/80 mt-0.5">
                    Key Projects &amp; Brochures
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/10 p-3.5">
                  <p className="text-2xl font-extrabold text-[#f3d991]">10+</p>
                  <p className="text-[11px] text-emerald-100/80 mt-0.5">
                    Top Developers Tracked
                  </p>
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                  "Hi, I would like to speak with Home Star Housing about buying or selling a property in Greater Noida West."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 w-full bg-[#C69C3D] text-[#143D2B] font-extrabold text-sm py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#b58c2e] transition shadow-md"
              >
                Speak With Our Desk <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 4-Step Process Strip */}
        <div className="mt-14 pt-12 border-t border-[#e5dec9]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#B8902E]">
                How We Work
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#143D2B] mt-1">
                Four clear steps from enquiry to keys
              </h3>
            </div>
            <p className="text-xs text-gray-500 max-w-sm">
              Statutory, government, society, or developer charges (where applicable) are always payable directly to the concerned authority.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="relative rounded-2xl bg-[#faf8f3] border border-[#e5dec9] p-5 hover:border-[#C69C3D] hover:shadow-sm transition"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold tracking-widest text-[#B8902E]">
                      STEP {step.num}
                    </span>
                    <Icon className="w-5 h-5 text-[#143D2B]" />
                  </div>
                  <h4 className="text-base font-bold text-[#143D2B]">
                    {step.title}
                  </h4>
                  <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
