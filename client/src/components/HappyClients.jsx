import React from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Bought 3 BHK in Amrapali Verona Heights",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    feedback:
      "Home Star Housing made our home-buying journey completely stress-free. Transparent pricing, clear documentation, and great follow-up right up to handover.",
  },
  {
    name: "Priya Verma",
    role: "Bought 2 BHK + Study in Dream Valley 2",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    feedback:
      "Got a great resale deal well within our budget. The team arranged site visits smoothly and explained every detail about the flat and society clearly.",
  },
  {
    name: "Amit & Neha Kapoor",
    role: "Bought 3 BHK in Centurian Terrace Garden",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    feedback:
      "Very professional and trustworthy team in Greater Noida West. No hidden charges and direct WhatsApp support whenever we had any questions.",
  },
  {
    name: "Sandeep Gupta",
    role: "Invested in Amrapali Golf Homes",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    feedback:
      "Best advisory for resale apartments in Techzone IV. They shortlisted genuine options quickly and helped us close the deal at the right market rate.",
  },
  {
    name: "Anjali Singh",
    role: "Bought 2 BHK in Amrapali Kingswood",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    feedback:
      "Super smooth experience from first call to registry. They showed us verified units only, which saved a lot of time for our family.",
  },
  {
    name: "Vikram Malhotra",
    role: "Bought 3 BHK in Amrapali Leisure Park",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    feedback:
      "Genuine market rates and zero pressure tactics. Their knowledge of Techzone IV societies and NBCC projects is really impressive.",
  },
  {
    name: "Meenakshi Joshi",
    role: "Bought 2 BHK in Centurian O2 Valley",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    feedback:
      "As first-time buyers we had many doubts, and the Home Star Housing team patiently guided us through every step including paperwork and transfer.",
  },
  {
    name: "Rohit Bansal",
    role: "Bought 3 BHK in Adarsh Awas Yojna",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    feedback:
      "Honest advice and quick WhatsApp updates throughout the process. Highly recommended if you are looking for resale flats in Greater Noida West.",
  },
];

export default function HappyClients() {
  return (
    <section className="py-16 bg-[#faf8f3] border-t border-[#e5dec9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#B8902E] mb-2">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143D2B]">
            Our Happy Clients
          </h2>
          <p className="mt-3 text-gray-600 text-sm sm:text-base">
            Trusted by families and investors across Greater Noida West for transparent resale deals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-[#e5dec9] shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#C69C3D] text-[#C69C3D]"
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#e5dec9]" />
                </div>

                <p className="text-gray-700 text-sm leading-relaxed mb-6">
                  "{item.feedback}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#C69C3D]/40 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-semibold text-[#143D2B] text-sm truncate">
                      {item.name}
                    </h3>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#143D2B] shrink-0" />
                  </div>
                  <p className="text-xs text-gray-500 truncate">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}