import React from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const WHATSAPP_NUM = "918178799197";

export default function QueryWithUs() {
  return (
    <section id="query" className="py-16 bg-white border-t border-[#e5dec9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#143D2B] text-white rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center border-2 border-[#C69C3D]/40">
          <div>
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#C69C3D]">
              Query With Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2">
              Ready to buy or sell? Let's discuss your property.
            </h2>
            <p className="text-sm text-emerald-100/85 mt-3 leading-relaxed">
              Property purchase, resale, fresh booking, investment, or selling assistance — connect directly with our team in Greater Noida West.
            </p>

            <div className="mt-6 space-y-3 text-sm text-emerald-100/90">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C69C3D]" />
                <a href="tel:+918178799197" className="hover:text-[#C69C3D] font-semibold">
                  +91 81787 99197
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C69C3D]" />
                <a href="mailto:hitesh20rj@gmail.com" className="hover:text-[#C69C3D]">
                  hitesh20rj@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C69C3D] shrink-0 mt-0.5" />
                <span>
                  B-2, 002 Amrapali Golf Homes & Kingswood, Noida-Greater Noida Link Rd, Haibatpur, Sector 4, Greater Noida, UP 201016
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 sm:p-8 border border-white/15">
            <h3 className="text-lg font-bold text-[#f3d991]">
              Connect with a Property Consultant
            </h3>
            <p className="text-xs text-emerald-100/80 mt-1.5 leading-relaxed">
              Tell us which project or unit you are interested in, along with your budget and preferred callback time.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent("Hi, I have a property query. Please connect me with a consultant.")}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#C69C3D] text-[#143D2B] font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#b58c2e] transition"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <a
                href="tel:+918178799197"
                className="flex-1 border border-[#C69C3D] text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
