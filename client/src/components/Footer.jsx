import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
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
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C69C3D] text-white flex items-center justify-center transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C69C3D] text-white flex items-center justify-center transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C69C3D] text-white flex items-center justify-center transition"
              >
                <Youtube className="w-4 h-4" />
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
                  Gaur City Mall, 12th Floor, Office No. 12105, Greater Noida
                  West, Uttar Pradesh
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
                <span>Mon – Sun: 11:00 AM – 6:00 PM</span>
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