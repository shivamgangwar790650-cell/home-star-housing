import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#143D2B] text-white border-t-4 border-[#C69C3D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Socials */}
          <div>
            <Logo variant="footer" className="mb-3" />
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#C69C3D] uppercase mb-3">
              A Unit of Richa Lifestyle
            </p>
            <p className="text-sm text-emerald-100/80 leading-relaxed mb-6">
              Your trusted resale real estate marketplace in Greater Noida West.
              Transparent pricing, verified properties, and direct support from
              site visit to registry.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/918178799197"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C69C3D] text-white flex items-center justify-center transition"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C69C3D] text-white flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C69C3D] text-white flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C69C3D] text-white flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C69C3D] text-white flex items-center justify-center transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-[#C69C3D] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li>
                <a href="#buy" className="hover:text-[#C69C3D] transition flex items-center gap-1.5">
                  Buy Resale Homes
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#C69C3D] transition flex items-center gap-1.5">
                  All Projects (12)
                </a>
              </li>
              <li>
                <a href="#sell" className="hover:text-[#C69C3D] transition flex items-center gap-1.5">
                  Sell Your Property
                </a>
              </li>
              <li>
                <a href="#shortlist" className="hover:text-[#C69C3D] transition flex items-center gap-1.5">
                  My Shortlist
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918178799197?text=Hi%2C%20I%20would%20like%20to%20schedule%20a%20site%20visit."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C69C3D] transition inline-flex items-center gap-1"
                >
                  Book Site Visit <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Projects */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-[#C69C3D] mb-4">
              Featured Projects
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li>
                <a href="#projects" className="hover:text-[#C69C3D] transition">
                  Amrapali Verona Heights
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#C69C3D] transition">
                  Dream Valley Phase 2
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#C69C3D] transition">
                  Centurian Terrace Garden
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#C69C3D] transition">
                  Amrapali Kingswood
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#C69C3D] transition">
                  Adarsh Awas Yojna
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#C69C3D] transition">
                  Amrapali Leisure Park
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-[#C69C3D] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C69C3D] shrink-0 mt-0.5" />
                <span>
                  B-2, 002 Amrapli golf homes and kingswood Noida-Greater Noida Link Rd, Haibatpur, Sector 4, Greater Noida, Ghaziabad, Uttar Pradesh 201016
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C69C3D] shrink-0" />
                <a
                  href="tel:+918178799197"
                  className="hover:text-[#C69C3D] transition font-medium"
                >
                  +91 81787 99197
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C69C3D] shrink-0" />
                <a
                  href="mailto:hitesh20rj@gmail.com"
                  className="hover:text-[#C69C3D] transition"
                >
                  hitesh20rj@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C69C3D] shrink-0" />
                <span>Mon - Sun: 11:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/70">
          <p>
            © {new Date().getFullYear()} Home Star Housing India Pvt. Ltd. All
            rights reserved.
          </p>
          <p>
            Crafted with care •{" "}
            <span className="text-[#C69C3D] font-semibold">
              Greater Noida West
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}