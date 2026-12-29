import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Lock, MessageCircle } from "lucide-react";


const WHATSAPP_NUM = "918178799197";

const NAV_LINKS = [
  { label: "Properties", href: "#buy" },
  { label: "EMI Calculator", href: "#emi-calculator" },
  { label: "Upcoming", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#e5dec9] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[96px] sm:min-h-[112px] py-2 sm:py-2.5 gap-4">
          {/* Left: Your Original Logo + Subtitle */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex flex-col items-start justify-center shrink-0 py-0.5 leading-tight"
          >
            <div className="flex items-center">
              <img src="/navbar-logo.png" alt="Home Star Housing India Pvt Ltd" className="h-20 sm:h-24 w-auto max-w-none object-contain scale-[1.04] origin-left" />
            </div>
          </a>

          {/* Center: Clean Single-Line Nav Links (Desktop) with Highlight, Pop & Animated Underline */}
          <nav className="hidden lg:flex items-center gap-2 text-[13px] font-semibold text-[#143D2B]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="group relative px-3 py-2 rounded-lg whitespace-nowrap transition-all duration-200 ease-out hover:text-[#B8902E] hover:bg-[#FAF8F3] hover:-translate-y-0.5 hover:scale-105"
              >
                {link.label}
                <span className="absolute left-3 right-3 bottom-1 h-[2px] bg-[#C69C3D] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out rounded-full" />
              </a>
            ))}
          </nav>

          {/* Right: CRM Login + Book Consultant (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#143D2B] bg-[#FAF8F3] hover:bg-[#f0ead9] border border-[#143D2B]/25 px-3.5 py-2 rounded-lg transition whitespace-nowrap"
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
              className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-[#143D2B] hover:bg-[#0e2c1f] text-[#f3d991] border border-[#C69C3D]/50 px-4 py-2 rounded-lg shadow-sm transition whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Book consultant
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-[#143D2B] hover:bg-[#FAF8F3] border border-[#e5dec9]"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-[#e5dec9] px-4 py-4 space-y-2 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block py-2 px-3 rounded-lg text-sm font-semibold text-[#143D2B] hover:bg-[#FAF8F3]"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-3 border-t border-[#e5dec9] grid grid-cols-2 gap-2.5">
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#143D2B] bg-[#FAF8F3] border border-[#143D2B]/25 py-2.5 rounded-lg"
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
              className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold bg-[#143D2B] text-[#f3d991] py-2.5 rounded-lg"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Book consultant
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
