import React, { useEffect, useState } from "react";
import { ArrowRight, Building2, MapPin, MessageCircle, Sparkles } from "lucide-react";

const WHATSAPP_NUM = "918178799197";

const SLIDES = [
  {
    url: "/hero/amrapali-golf-homes.jpg",
    fallback: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=85",
    label: "Amrapali Golf Homes & Kingswood",
    location: "Sector 4 · Greater Noida West",
  },
  {
    url: "/hero/amrapali-dream-valley.jpg",
    fallback: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=85",
    label: "Amrapali Dream Valley 2",
    location: "Techzone IV · Noida Extension",
  },
  {
    url: "/hero/amrapali-verona-heights.jpg",
    fallback: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85",
    label: "Amrapali Verona Heights",
    location: "Techzone IV · Greater Noida West",
  },
  {
    url: "/hero/gaur-city-noida-ext.jpg",
    fallback: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&q=85",
    label: "Gaur City & Techzone IV Corridor",
    location: "Greater Noida West · Noida",
  },
];

export default function HeroBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="home" className="w-full relative">
      <style>{`
        @keyframes hero-kenburns {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.1); }
        }
        .hero-slide-active {
          opacity: 1;
          animation: hero-kenburns 6s ease-out forwards;
        }
        .hero-slide-inactive {
          opacity: 0;
        }
      `}</style>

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

      {/* 2. Full-Screen Cinematic Hero Banner */}
      <section className="relative w-full min-h-[78vh] sm:min-h-[82vh] flex items-center overflow-hidden bg-[#0e2c1f]">
        {SLIDES.map((slide, idx) => (
          <img
            key={slide.label}
            src={slide.url}
            onError={(e) => {
              if (e.currentTarget.src !== slide.fallback) {
                e.currentTarget.src = slide.fallback;
              }
            }}
            alt={`${slide.label} — ${slide.location}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === active ? "hero-slide-active" : "hero-slide-inactive"
            }`}
          />
        ))}

        {/* Dark Left-to-Right Gradient Overlay */}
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
              Your next address.
              <br />
              Chosen with clarity.
            </h1>

            <p className="text-sm sm:text-base text-white/90 mt-5 max-w-lg leading-relaxed font-normal drop-shadow-sm">
              Home Star Housing specialises in property sale, purchase, resale, fresh bookings and investment opportunities across Greater Noida West and Noida Extension.
            </p>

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

            <div className="mt-12 flex flex-wrap items-center gap-8 sm:gap-12">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">12+</p>
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-white/75 mt-0.5">
                  Projects Covered
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">10+</p>
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-white/75 mt-0.5">
                  Years of Expertise
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">100%</p>
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-white/75 mt-0.5">
                  Verified Guidance
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicator Dots + Real Society Location Badge */}
        <div className="absolute bottom-5 left-5 sm:left-8 lg:left-12 z-10 flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.label}
                type="button"
                aria-label={`Slide ${idx + 1}: ${slide.label}`}
                onClick={() => setActive(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === active ? "w-7 bg-[#C69C3D]" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 bg-[#0e2c1f]/75 backdrop-blur-sm border border-[#C69C3D]/40 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide text-white/95">
            <MapPin className="w-3 h-3 text-[#C69C3D]" />
            <span>{SLIDES[active].label}</span>
            <span className="text-white/60 hidden sm:inline">· {SLIDES[active].location}</span>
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
