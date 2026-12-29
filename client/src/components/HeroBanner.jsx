import React, { useEffect, useState } from "react";
import { ArrowRight, Building2, MessageCircle, Sparkles } from "lucide-react";

const WHATSAPP_NUM = "918178799197";

const VIDEO_CLIPS = [
  {
    src: "/hero/clip1.mp4",
    poster: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
    label: "Noida Expressway & High-Rise Skyline",
  },
  {
    src: "/hero/clip2.mp4",
    poster: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80",
    label: "Greater Noida West Residential Towers",
  },
  {
    src: "/hero/clip3.mp4",
    poster: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&q=80",
    label: "Techzone IV & Sector 4 Corridor",
  },
  {
    src: "/hero/clip4.mp4",
    poster: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80",
    label: "Amrapali Golf Homes & Kingswood",
  },
];

export default function HeroBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % VIDEO_CLIPS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="home" className="w-full relative">
      {/* 1. Slim Top Announcement Bar */}
      <div className="bg-[#FAF8F3] border-b border-[#e5dec9] py-2 px-4 text-center">
        <p className="text-[11px] sm:text-xs text-[#143D2B] font-medium inline-flex items-center justify-center gap-1.5 flex-wrap">
          <Sparkles className="w-3.5 h-3.5 text-[#C69C3D] shrink-0" />
          <span className="font-bold text-[#B8902E]">Happy New Year 2027</span>
          <span className="text-gray-600">
            · Wishing our clients and channel partners a year of prosperity, new beginnings and trusted relationships.
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#C69C3D] shrink-0 hidden sm:inline" />
        </p>
      </div>

      {/* 2. Full-Screen Cinematic Hero Banner with 4 Video Clips */}
      <section className="relative w-full min-h-[78vh] sm:min-h-[82vh] flex items-center overflow-hidden bg-[#0e2c1f]">
        {VIDEO_CLIPS.map((clip, idx) => (
          <video
            key={clip.src}
            src={clip.src}
            poster={clip.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Dark Left-to-Right Gradient Overlay for crisp text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,31,22,0.88) 0%, rgba(10,31,22,0.68) 45%, rgba(10,31,22,0.28) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Left-Aligned Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#f3d991] mb-4">
              <Building2 className="w-4 h-4 text-[#C69C3D]" />
              Property Sale &amp; Purchase Specialists
            </p>

            <h1 className="font-sans text-4xl sm:text-6xl lg:text-[66px] font-extrabold text-white leading-[1.06] tracking-tight drop-shadow-sm">
              Buy better.
              <br />
              Sell with confidence.
            </h1>

            <p className="text-sm sm:text-base text-white/90 mt-5 max-w-lg leading-relaxed font-normal drop-shadow-sm">
              Home Star Housing specialises in property sale, purchase, resale, fresh bookings and investment opportunities across Greater Noida West and Noida Extension.
            </p>

            {/* Two Crisp CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                  "Hi, I would like to book a free property consultation with Home Star Housing."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#C69C3D] hover:bg-[#b58c2e] text-[#143D2B] font-extrabold text-sm px-6 py-3 rounded-lg shadow-lg transition"
              >
                Book free consultation <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("buy")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/60 text-white font-bold text-sm px-6 py-3 rounded-lg transition"
              >
                Explore properties
              </button>
            </div>

            {/* 3 Bottom Stats */}
            <div className="mt-12 flex flex-wrap items-center gap-8 sm:gap-12">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">
                  12+
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-white/75 mt-0.5">
                  Projects Covered
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">
                  10+
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-white/75 mt-0.5">
                  Years of Expertise
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">
                  100%
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-white/75 mt-0.5">
                  Verified Guidance
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Clip Indicator Dots + Location Label */}
        <div className="absolute bottom-5 left-5 sm:left-8 lg:left-12 z-10 flex items-center gap-3">
          <div className="flex items-center gap-2">
            {VIDEO_CLIPS.map((clip, idx) => (
              <button
                key={clip.src}
                type="button"
                aria-label={`Play clip ${idx + 1}: ${clip.label}`}
                onClick={() => setActive(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === active ? "w-7 bg-[#C69C3D]" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
          <span className="hidden sm:inline text-[11px] font-semibold tracking-wider text-white/80">
            {VIDEO_CLIPS[active].label}
          </span>
        </div>
      </section>

      {/* 3. Floating WhatsApp Button (Bottom Right) */}
      <a
        href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
          "Hi, I would like to enquire about properties in Greater Noida West."
        )}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm px-4 py-2.5 rounded-full shadow-xl transition"
      >
        <MessageCircle className="w-4 h-4 fill-white" />
        WhatsApp
      </a>
    </div>
  );
}
