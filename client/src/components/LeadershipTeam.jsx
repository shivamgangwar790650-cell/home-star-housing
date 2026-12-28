import React from "react";
import { Award, ShieldCheck, Users } from "lucide-react";

const leaders = [
  {
    name: "Hitesh Mittal",
    role: "Founder & Director",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    bio: "Leading Home Star Housing India Pvt. Ltd. with a commitment to transparent resale pricing, verified property documentation, and dedicated client guidance across Greater Noida West.",
  },
  {
    name: "Advisory & Sales Team",
    role: "Resale & Investment Specialists",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80",
    bio: "Local Techzone IV experts assisting families and investors with shortlisted site visits, fair market valuation, and smooth buyer–seller coordination.",
  },
  {
    name: "Documentation Support",
    role: "Transfer & Registry Coordination",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    bio: "Helping clients navigate paperwork, NBCC/society coordination, and transfer formalities step-by-step right up to possession.",
  },
];

export default function LeadershipTeam() {
  return (
    <section id="team" className="py-16 bg-[#faf8f3] border-t border-[#e5dec9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#B8902E]">
            About Our People
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143D2B] mt-2">
            Leadership & Team
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Experienced local professionals focused on property sales, resale, investments, and client coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leaders.map((person, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#e5dec9] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <div className="h-56 overflow-hidden bg-[#143D2B]/10">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8902E]">
                  {person.role}
                </span>
                <h3 className="text-xl font-bold text-[#143D2B] mt-1">
                  {person.name}
                </h3>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  {person.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
