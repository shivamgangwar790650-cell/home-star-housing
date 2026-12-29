import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  MessageSquareQuote,
  Users,
  ExternalLink,
  Search,
  Star,
  Phone,
  LogOut,
  Plus,
  RefreshCw,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("overview");
  const [projects, setProjects] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [projRes, revRes] = await Promise.allSettled([
        fetch(`${API_BASE}/api/projects`),
        fetch(`${API_BASE}/api/reviews`),
      ]);

      if (projRes.status === "fulfilled" && projRes.value.ok) {
        const pData = await projRes.value.json();
        setProjects(Array.isArray(pData) ? pData : []);
      }
      if (revRes.status === "fulfilled" && revRes.value.ok) {
        const rData = await revRes.value.json();
        setReviews(Array.isArray(rData) ? rData : []);
      }
    } catch (err) {
      console.error("CRM load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const filteredProjects = projects.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      String(p.name || p.title || "").toLowerCase().includes(q) ||
      String(p.location || "").toLowerCase().includes(q) ||
      String(p.status || p.category || "").toLowerCase().includes(q)
    );
  });

  const filteredReviews = reviews.filter((r) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      String(r.name || "").toLowerCase().includes(q) ||
      String(r.project || "").toLowerCase().includes(q) ||
      String(r.comment || "").toLowerCase().includes(q)
    );
  });

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) /
          reviews.length
        ).toFixed(1)
      : "5.0";

  const navItems = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "inventory", label: "Inventory & Projects", icon: Building2 },
    { id: "reviews", label: "Client Reviews", icon: MessageSquareQuote },
    { id: "desk", label: "Client Desk", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col lg:flex-row">
      {/* Left Sidebar (Deep Green Executive Theme) */}
      <aside className="w-full lg:w-64 bg-[#143D2B] text-white flex flex-col shrink-0 border-r border-[#C69C3D]/30">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#C69C3D] text-[#143D2B] font-extrabold flex items-center justify-center text-sm shadow">
              HS
            </div>
            <div>
              <p className="font-serif font-bold text-base leading-tight text-white">
                Home Star CRM
              </p>
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#f3d991]">
                Admin Portal
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-x-auto lg:overflow-visible flex lg:flex-col gap-1.5 lg:gap-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                  active
                    ? "bg-[#C69C3D] text-[#143D2B] shadow"
                    : "text-emerald-100/85 hover:bg-white/10"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2 hidden lg:block">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 rounded-xl transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> View Live Website
          </Link>
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 text-emerald-200/80 hover:text-white text-xs font-medium py-1.5 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Exit CRM
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#e5dec9] px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20">
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#143D2B]">
              {activeTab === "overview" && "Executive Dashboard"}
              {activeTab === "inventory" && "Inventory & Projects"}
              {activeTab === "reviews" && "Client Reviews"}
              {activeTab === "desk" && "Client & Sales Desk"}
            </h1>
            <p className="text-xs text-gray-500">
              Home Star Housing India Pvt. Ltd. · Greater Noida West
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects or reviews..."
                className="pl-9 pr-3 py-2 text-xs rounded-xl border border-[#e5dec9] bg-[#FAF8F3] focus:outline-none focus:border-[#C69C3D] w-56"
              />
            </div>

            <button
              type="button"
              onClick={fetchAll}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#FAF8F3] border border-[#e5dec9] text-[#143D2B] px-3 py-2 rounded-xl hover:border-[#C69C3D] transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>

            <Link
              to="/"
              className="lg:hidden inline-flex items-center gap-1 text-xs font-bold bg-[#143D2B] text-white px-3 py-2 rounded-xl"
            >
              Site <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* Workspace Body */}
        <main className="p-5 sm:p-8 flex-1 space-y-6">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Total Projects
              </p>
              <p className="text-3xl font-extrabold text-[#143D2B] mt-2">
                {projects.length}
              </p>
              <p className="text-[11px] text-[#B8902E] font-semibold mt-1">
                Synced with MongoDB
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Published Reviews
              </p>
              <p className="text-3xl font-extrabold text-[#143D2B] mt-2">
                {reviews.length}
              </p>
              <p className="text-[11px] text-emerald-700 font-semibold mt-1 inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Live on website
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Average Rating
              </p>
              <p className="text-3xl font-extrabold text-[#143D2B] mt-2 flex items-center gap-1.5">
                {avgRating}
                <Star className="w-6 h-6 fill-[#C69C3D] text-[#C69C3D]" />
              </p>
              <p className="text-[11px] text-gray-500 mt-1">
                Verified client feedback
              </p>
            </div>

            <div className="bg-[#143D2B] text-white rounded-2xl border border-[#C69C3D]/40 p-5 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#f3d991]">
                Direct Sales Desk
              </p>
              <p className="text-lg font-extrabold mt-2">+91 81787 99197</p>
              <a
                href="https://wa.me/918178799197"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-bold text-[#f3d991] hover:underline inline-flex items-center gap-1 mt-1"
              >
                Open WhatsApp Desk <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif text-lg font-bold text-[#143D2B]">
                    Recent Projects
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("inventory")}
                    className="text-xs font-bold text-[#B8902E] hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="divide-y divide-[#e5dec9]">
                  {projects.slice(0, 5).map((p, idx) => (
                    <div
                      key={p._id || idx}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#143D2B] truncate">
                          {p.name || p.title || "Project"}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {p.location || "Greater Noida West"}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#e5dec9] text-[#143D2B] shrink-0">
                        {p.status || p.category || "Active"}
                      </span>
                    </div>
                  ))}
                  {projects.length === 0 && !loading && (
                    <p className="text-xs text-gray-500 py-4">
                      No projects found. Run your backend server or seed script.
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif text-lg font-bold text-[#143D2B]">
                    Latest Client Reviews
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("reviews")}
                    className="text-xs font-bold text-[#B8902E] hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="space-y-3">
                  {reviews.slice(0, 3).map((rev, idx) => (
                    <div
                      key={rev._id || idx}
                      className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#e5dec9]"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs font-bold text-[#143D2B]">
                          {rev.name}
                        </p>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3 h-3 ${
                                s <= rev.rating
                                  ? "fill-[#C69C3D] text-[#C69C3D]"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2 italic">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))}
                  {reviews.length === 0 && !loading && (
                    <p className="text-xs text-gray-500 py-4">
                      No reviews submitted yet.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* INVENTORY TAB */}
          {activeTab === "inventory" && (
            <div className="bg-white rounded-2xl border border-[#e5dec9] shadow-sm overflow-hidden">
              <div className="p-5 border-b border-[#e5dec9] flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-bold text-[#143D2B]">
                  All Projects ({filteredProjects.length})
                </h2>
                <a
                  href="https://wa.me/918178799197?text=Add%20new%20inventory%20update"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#143D2B] text-white px-4 py-2 rounded-xl hover:bg-[#0e2c1f] transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Request Inventory Update
                </a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#FAF8F3] text-[11px] font-bold uppercase tracking-wider text-gray-500 border-b border-[#e5dec9]">
                    <tr>
                      <th className="py-3 px-5">Project</th>
                      <th className="py-3 px-5">Location</th>
                      <th className="py-3 px-5">Config</th>
                      <th className="py-3 px-5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5dec9] text-sm">
                    {filteredProjects.map((p, idx) => (
                      <tr key={p._id || idx} className="hover:bg-[#FAF8F3]/60">
                        <td className="py-3.5 px-5 font-bold text-[#143D2B]">
                          {p.name || p.title || "—"}
                        </td>
                        <td className="py-3.5 px-5 text-gray-600 text-xs">
                          {p.location || "Greater Noida West"}
                        </td>
                        <td className="py-3.5 px-5 text-gray-600 text-xs">
                          {p.config || p.bhk || p.type || "2 / 3 BHK"}
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {p.status || p.category || "Active"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === "reviews" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredReviews.map((rev, idx) => (
                <div
                  key={rev._id || idx}
                  className="bg-white rounded-2xl border border-[#e5dec9] p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 mb-2.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s <= rev.rating
                              ? "fill-[#C69C3D] text-[#C69C3D]"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#e5dec9]">
                    <p className="text-xs font-bold text-[#143D2B] uppercase">
                      {rev.name}
                    </p>
                    <p className="text-[11px] font-semibold text-[#B8902E]">
                      {rev.project || "Home Star Housing"}
                    </p>
                  </div>
                </div>
              ))}
              {filteredReviews.length === 0 && (
                <p className="text-sm text-gray-500 col-span-full">
                  No reviews match your search.
                </p>
              )}
            </div>
          )}

          {/* CLIENT DESK TAB */}
          {activeTab === "desk" && (
            <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 sm:p-8 shadow-sm max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#143D2B] text-[#f3d991] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#143D2B]">
                    Home Star Housing Sales Desk
                  </h2>
                  <p className="text-xs text-gray-500">
                    Gaur City Mall, 12th Floor, Office No. 12105 · Greater Noida West
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                All incoming buyer, seller, and resale enquiries open directly on the official WhatsApp desk so your team can respond immediately and track follow-ups.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+918178799197"
                  className="inline-flex items-center gap-2 bg-[#143D2B] text-white font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-[#0e2c1f] transition"
                >
                  <Phone className="w-4 h-4" /> Call +91 81787 99197
                </a>
                <a
                  href="https://wa.me/918178799197"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C69C3D] text-[#143D2B] font-extrabold text-sm px-5 py-2.5 rounded-xl hover:bg-[#b58c2e] transition"
                >
                  Open WhatsApp Desk <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
