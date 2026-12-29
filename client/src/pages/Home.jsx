import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart, Phone, Search, MapPin, Building2, FileText,
  X, MessageCircle, LogOut, User as UserIcon, ShieldCheck
} from 'lucide-react';
import API from '../api';
import Logo from '../components/Logo';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import FeaturedDevelopers from '../components/FeaturedDevelopers';
import EmiCalculator from '../components/EmiCalculator';
import UpcomingProjects from '../components/UpcomingProjects';
import AboutHomeStar from '../components/AboutHomeStar';
import LeadershipTeam from '../components/LeadershipTeam';
import ReviewsSection from '../components/ReviewsSection';
import QueryWithUs from '../components/QueryWithUs';
import HappyClients from '../components/HappyClients';
import Footer from '../components/Footer';
import AuthModal from '../components/AuthModal';

const WHATSAPP_NUM = '918178799197';
const INR = (n) => '\u20B9' + Number(n || 0).toLocaleString('en-IN');

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [projectFilter, setProjectFilter] = useState('All');
  const [bhkFilter, setBhkFilter] = useState('All');
  const [budgetFilter, setBudgetFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [onlyShortlist, setOnlyShortlist] = useState(false);

  // Auth & Shortlist
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('hs_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [shortlist, setShortlist] = useState(() => {
    const saved = localStorage.getItem('hs_shortlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [authOpen, setAuthOpen] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propRes, projRes] = await Promise.all([
          API.get('/properties'),
          API.get('/projects'),
        ]);
        setProperties(propRes.data);
        setProjects(projRes.data);
      } catch (err) {
        console.error('Failed to load inventory:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    const token = localStorage.getItem('hs_token');
    if (token) {
      API.get('/auth/me')
        .then(({ data }) => {
          setUser(data);
          setShortlist((data.shortlist || []).map((id) => String(id)));
          localStorage.setItem('hs_user', JSON.stringify(data));
        })
        .catch(() => {});
    }
  }, []);

  const toggleShortlist = async (propId) => {
    const idStr = String(propId);
    if (user) {
      try {
        const { data } = await API.post(`/auth/shortlist/${idStr}`);
        const updated = (data.shortlist || []).map((id) => String(id));
        setShortlist(updated);
      } catch (err) {
        console.error(err);
      }
    } else {
      const updated = shortlist.includes(idStr)
        ? shortlist.filter((i) => i !== idStr)
        : [...shortlist, idStr];
      setShortlist(updated);
      localStorage.setItem('hs_shortlist', JSON.stringify(updated));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('hs_token');
    localStorage.removeItem('hs_user');
    setUser(null);
    setShortlist(JSON.parse(localStorage.getItem('hs_shortlist') || '[]'));
    setOnlyShortlist(false);
  };

  const filtered = useMemo(() => {
    let list = [...properties];
    if (onlyShortlist) list = list.filter((p) => shortlist.includes(String(p._id)));
    if (projectFilter !== 'All') list = list.filter((p) => p.project === projectFilter);
    if (bhkFilter !== 'All') list = list.filter((p) => p.bhk.toLowerCase().includes(bhkFilter.toLowerCase()));
    if (budgetFilter !== 'All') list = list.filter((p) => p.totalPrice <= Number(budgetFilter));
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.unitRef.toLowerCase().includes(q) ||
          p.project.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price_asc') list.sort((a, b) => a.totalPrice - b.totalPrice);
    if (sortBy === 'price_desc') list.sort((a, b) => b.totalPrice - a.totalPrice);
    if (sortBy === 'rate_asc') list.sort((a, b) => a.ratePerSqFt - b.ratePerSqFt);
    return list;
  }, [properties, onlyShortlist, shortlist, projectFilter, bhkFilter, budgetFilter, searchQuery, sortBy]);

  const enquiryLink = (p) => {
    const msg = `Hi Home Star Housing, I am interested in resale unit ${p.unitRef} (${p.bhk}, ${p.areaSqFt} sq ft, Floor ${p.floor}) in ${p.project} priced at ${INR(p.totalPrice)}. Please share details.`;
    return `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`;
  };

  const sellerLink = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
    'Hi Home Star Housing, I want to sell my property in Greater Noida West.\nProject name:\nUnit & floor:\nConfiguration (BHK):\nArea (sq ft):\nExpected rate (Rs/sq ft):'
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f6f0]">
      {/* Header */}
      <Navbar />

      {/* Hero */}
      <HeroBanner />
      <EmiCalculator />
      <FeaturedDevelopers />
      <UpcomingProjects />

      <section id="buy" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full relative overflow-hidden">
        <div className="hidden lg:flex pointer-events-none select-none items-center justify-center absolute right-8 xl:right-20 top-6 xl:top-8 z-0">
          
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#143d2b]">Available Resale Homes</h2>
            <p className="text-sm text-gray-600">
              Showing {filtered.length} of {properties.length} homes
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setOnlyShortlist(!onlyShortlist)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border flex items-center gap-1.5 transition ${
                onlyShortlist
                  ? 'bg-[#143d2b] text-white border-[#143d2b]'
                  : 'bg-white text-[#143d2b] border-[#d8cfb5]'
              }`}
            >
              <Heart className={`w-4 h-4 ${onlyShortlist ? 'fill-current' : ''}`} />
              Shortlist ({shortlist.length})
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#d8cfb5] rounded-lg px-3 py-1.5 text-sm font-medium text-[#143d2b]"
            >
              <option value="default">Sort: Default</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rate_asc">Rate/sq ft: Low to High</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-500 font-medium">Loading resale inventory...</div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-[#e5dec9] rounded-2xl p-10 text-center">
            <p className="text-gray-600 font-medium">No matching homes found.</p>
            <button
              onClick={() => {
                setProjectFilter('All');
                setBhkFilter('All');
                setBudgetFilter('All');
                setSearchQuery('');
                setOnlyShortlist(false);
              }}
              className="mt-3 text-sm font-bold text-[#143d2b] underline"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => {
              const saved = shortlist.includes(String(p._id));
              return (
                <div
                  key={p._id}
                  className="group bg-white rounded-2xl border border-[#e5dec9] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#C69C3D] transition-all duration-300 flex flex-col"
                >
                  {/* Executive Card Header */}
                  <div className="relative h-44 bg-gradient-to-br from-[#1b4d37] via-[#143d2b] to-[#0b2319] p-5 flex flex-col justify-between text-white overflow-hidden">
                    <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#C69C3D]/20 blur-2xl group-hover:scale-125 transition-transform duration-500" />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 bg-[#C69C3D] text-[#0e2c1f] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {p.status || 'Resale'}
                      </span>
                      <button
                        onClick={() => toggleShortlist(p._id)}
                        className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 flex items-center justify-center transition"
                        title="Save to shortlist"
                      >
                        <Heart className={`w-4 h-4 transition ${saved ? 'fill-[#f3d991] text-[#f3d991] scale-110' : 'text-white'}`} />
                      </button>
                    </div>
                    <div className="relative z-10">
                      <div className="text-[11px] font-medium text-[#f3d991]/90 flex items-center gap-1 mb-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C69C3D] shrink-0" />
                        <span className="truncate">{p.location}</span>
                      </div>
                      <div className="font-serif font-bold text-lg leading-snug truncate">{p.project}</div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-extrabold text-[#143d2b] text-lg tracking-tight">{p.unitRef}</span>
                      <span className="bg-[#FAF8F3] border border-[#e5dec9] text-[#143d2b] text-xs font-extrabold px-3 py-1 rounded-lg">
                        {p.bhk}
                      </span>
                    </div>

                    {/* Spec Strip */}
                    <div className="grid grid-cols-3 divide-x divide-[#e5dec9] text-center bg-[#FAF8F3] border border-[#e5dec9]/80 rounded-xl py-3 px-1 mb-5">
                      <div className="px-1">
                        <div className="text-[10px] uppercase tracking-wider font-bold text-gray-500">Floor</div>
                        <div className="text-sm font-extrabold text-[#143d2b] mt-0.5">{p.floor}</div>
                      </div>
                      <div className="px-1">
                        <div className="text-[10px] uppercase tracking-wider font-bold text-gray-500">Area</div>
                        <div className="text-sm font-extrabold text-[#143d2b] mt-0.5">{p.areaSqFt} ft&sup2;</div>
                      </div>
                      <div className="px-1">
                        <div className="text-[10px] uppercase tracking-wider font-bold text-gray-500">Rate</div>
                        <div className="text-sm font-extrabold text-[#143d2b] mt-0.5">{INR(p.ratePerSqFt)}</div>
                      </div>
                    </div>

                    {/* Pricing Callout */}
                    <div className="border-t border-[#e5dec9]/70 pt-3.5 mb-5 flex items-end justify-between gap-2">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider font-bold text-[#B8902E]">Total Price</div>
                        <div className="text-2xl font-extrabold text-[#143d2b] leading-tight mt-0.5">{INR(p.totalPrice)}</div>
                      </div>
                      <div className="text-[11px] text-gray-500 text-right leading-tight">
                        {INR(p.ratePerSqFt)}/sq ft
                        <br />
                        &times; {p.areaSqFt} sq ft
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="mt-auto grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => setSelectedUnit(p)}
                        className="border border-[#143d2b]/30 hover:border-[#143d2b] text-[#143d2b] font-bold text-xs sm:text-sm py-2.5 rounded-xl hover:bg-[#FAF8F3] transition"
                      >
                        Details
                      </button>
                      <a
                        href={enquiryLink(p)}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-[#143d2b] hover:bg-[#0e2c1f] text-[#f3d991] font-extrabold text-xs sm:text-sm py-2.5 rounded-xl shadow-sm hover:shadow-md transition flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#C69C3D]" /> Enquire
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-white border-y border-[#e5dec9] py-14 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#B8902E] mb-2">
              Featured Societies
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#143d2b]">
              Our Projects
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Verified resale inventory across premium residential societies in Greater Noida West.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {projects.map((proj) => {
              const count = properties.filter((u) => u.project === proj.name).length;
              return (
                <div
                  key={proj._id}
                  className="group h-full bg-[#FAF8F3] border border-[#e5dec9] hover:border-[#C69C3D] rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#143d2b] text-[#f3d991] flex items-center justify-center group-hover:scale-105 transition">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white border border-[#e5dec9] text-[#B8902E]">
                        {count} {count === 1 ? 'Unit' : 'Units'}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-[#143d2b] text-lg leading-snug">
                      {proj.name}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1.5 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C69C3D] shrink-0" />
                      <span className="truncate">{proj.location}</span>
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#e5dec9]/80">
                      <p className="text-[10px] uppercase tracking-wider font-bold text-gray-500">
                        Starting From
                      </p>
                      <p className="text-base font-extrabold text-[#143d2b] mt-0.5">
                        {INR(proj.startingRate)}<span className="text-xs font-semibold text-gray-500">/sq ft</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setProjectFilter(proj.name);
                        document.getElementById('buy')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full bg-[#143d2b] hover:bg-[#0e2c1f] text-[#f3d991] text-xs font-extrabold py-2.5 rounded-xl shadow-sm transition"
                    >
                      View Units
                    </button>
                    <a
                      href={proj.brochureUrl || `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(`Please share brochure and floor plan PDF for ${proj.name}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-white border border-[#C69C3D]/70 hover:border-[#143d2b] text-[#143d2b] text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#f2ebda] transition"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#B8902E]" />
                      {proj.brochureUrl ? "View Brochure PDF" : "Request Brochure PDF"}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <AboutHomeStar />
      <LeadershipTeam />
      <HappyClients />
      <ReviewsSection />
      <QueryWithUs />

      <Footer />

      {/* Unit Details Modal */}
      {selectedUnit && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="bg-[#143d2b] text-white px-6 py-4 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">{selectedUnit.unitRef} &middot; {selectedUnit.bhk}</h3>
                <p className="text-xs text-[#e5dec9]">{selectedUnit.project}</p>
              </div>
              <button onClick={() => setSelectedUnit(null)} className="p-1 hover:bg-white/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-sm">
              <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Location</span><span className="font-semibold">{selectedUnit.location}</span></div>
              <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Floor</span><span className="font-semibold">{selectedUnit.floor}</span></div>
              <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Area</span><span className="font-semibold">{selectedUnit.areaSqFt} sq ft</span></div>
              <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Rate</span><span className="font-semibold">{INR(selectedUnit.ratePerSqFt)} / sq ft</span></div>
              <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Transfer Charges</span><span className="font-semibold">{selectedUnit.transferCharges === 'Yes' ? 'Yes' : 'No'}</span></div>
              <div className="flex justify-between items-center text-base pt-1">
                <div>
                  <span className="font-bold text-[#143d2b]">Total Price</span>
                  <div className="text-xs font-semibold text-gray-500">
                    {selectedUnit.transferCharges === 'Yes' ? '(Exclusive of Transfer Charges)' : '(All Inclusive)'}
                  </div>
                </div>
                <span className="font-extrabold text-[#143d2b]">{INR(selectedUnit.totalPrice)}</span>
              </div>
              <a
                href={enquiryLink(selectedUnit)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 w-full bg-[#143d2b] text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-[#0e2c1f]"
              >
                <MessageCircle className="w-4 h-4 text-[#c69c3d]" /> Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthSuccess={(u) => {
          setUser(u);
          setShortlist((u.shortlist || []).map((id) => String(id)));
        }}
      />
    </div>
  );
}
