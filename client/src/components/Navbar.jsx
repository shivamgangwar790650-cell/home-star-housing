import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  Lock,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const WHATSAPP_NUM = "918178799197";
const PHONE_DISPLAY = "+91 81787 99197";

const NAV_LINKS = [
  { label: "Properties", href: "#buy" },
  { label: "EMI Calculator", href: "#emi-calculator" },
  { label: "Upcoming Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    setActiveHref(href);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* 1. Slim Corporate Top Utility Bar */}
      <div className="hidden md:block bg-[#143D2B] text-[#f3d991] border-b border-[#C69C3D]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] font-medium tracking-wide">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <MapPin className="w-3.5 h-3.5 text-[#C69C3D]" />
              B-2, 002 Amrapli golf homes and kingswood Noida-Greater Noida Link Rd, Haibatpur, Sector 4, Greater Noida, Ghaziabad, Uttar Pradesh 201016
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/80">
              <Clock className="w-3.5 h-3.5 text-[#C69C3D]" />
              Mon – Sun · 10:00 AM – 7:00 PM
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:+${WHATSAPP_NUM}`}
              className="inline-flex items-center gap-1.5 text-[#f3d991] hover:text-white font-bold transition"
            >
              <Phone className="w-3.5 h-3.5" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/98 backdrop-blur-md shadow-lg border-[#C69C3D]/40"
            : "bg-white/95 backdrop-blur-sm shadow-sm border-[#e5dec9]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between min-h-[96px] sm:min-h-[110px] py-2 gap-4">
            {/* Left: Official 2027 Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="flex items-center shrink-0 py-0.5 focus:outline-none"
            >
              <img
                src="/navbar-logo.png"
                alt="Home Star Housing India Pvt Ltd"
                className="h-20 sm:h-24 w-auto max-w-none object-contain scale-[1.03] origin-left transition-transform duration-300 hover:scale-[1.06]"
              />
            </a>

            {/* Center: Executive Nav Links with Highlight, Pop & Animated Gold Underline */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13px] font-semibold text-[#143D2B]">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`group relative px-3.5 py-2 rounded-lg whitespace-nowrap transition-all duration-200 ease-out hover:text-[#B8902E] hover:bg-[#FAF8F3] hover:-translate-y-0.5 hover:scale-105 ${
                      isActive ? "text-[#B8902E] bg-[#FAF8F3]" : ""
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] bg-[#C69C3D] origin-left transition-transform duration-200 ease-out rounded-full ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right: CRM Login & Book Consultant CTAs */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#143D2B] bg-[#FAF8F3] hover:bg-[#f2ebda] border border-[#143D2B]/20 hover:border-[#C69C3D] px-3.5 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shadow-sm"
              >
                <Lock className="w-3.5 h-3.5 text-[#B8902E]" />
                CRM Login
              </Link>

              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                  "Hi, I would like to book a property consultation with Home Star Housing."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs font-extrabold bg-[#143D2B] hover:bg-[#0e2c1f] text-[#f3d991] border border-[#C69C3D]/60 px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Book consultant
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-xl text-[#143D2B] bg-[#FAF8F3] hover:bg-[#f0ead9] border border-[#e5dec9] transition"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="lg:hidden bg-white border-t border-[#e5dec9] px-4 py-4 space-y-2 shadow-xl">
            <div className="pb-3 mb-2 border-b border-[#e5dec9] flex items-center justify-between text-[11px] text-[#143D2B]">
              <span className="inline-flex items-center gap-1 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#C69C3D]" />
                B-2, 002 Amrapli golf homes and kingswood Noida-Greater Noida Link Rd, Haibatpur, Sector 4, Greater Noida, Ghaziabad, Uttar Pradesh 201016
              </span>
              <a
                href={`tel:+${WHATSAPP_NUM}`}
                className="font-bold text-[#B8902E]"
              >
                Call Now
              </a>
            </div>

            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block py-2.5 px-3.5 rounded-xl text-sm font-semibold text-[#143D2B] hover:bg-[#FAF8F3] hover:text-[#B8902E] transition"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 border-t border-[#e5dec9] grid grid-cols-2 gap-2.5">
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#143D2B] bg-[#FAF8F3] border border-[#143D2B]/20 py-2.5 rounded-xl"
              >
                <Lock className="w-3.5 h-3.5 text-[#B8902E]" />
                CRM Login
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                  "Hi, I would like to book a property consultation with Home Star Housing."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold bg-[#143D2B] text-[#f3d991] py-2.5 rounded-xl"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Book consultant
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
