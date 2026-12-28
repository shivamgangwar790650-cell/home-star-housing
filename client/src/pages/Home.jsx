import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart, Phone, Search, MapPin, Building2, FileText,
  X, MessageCircle, LogOut, User as UserIcon, ShieldCheck
} from 'lucide-react';
import API from '../api';
import Logo from '../components/Logo';
import HappyClients from '../components/HappyClients';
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
      <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-[#e5dec9] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between gap-6">
          <a href="#buy" className="flex items-center gap-2 shrink-0">
            <Logo />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-[#143d2b] tracking-wide">
            <a href="#buy" className="hover:text-[#c69c3d] transition">Buy</a>
            <a href="#projects" className="hover:text-[#c69c3d] transition">Projects</a>
            <a href="#sell" className="hover:text-[#c69c3d] transition">Sell</a>
            <button
              onClick={() => { setOnlyShortlist(true); document.getElementById('buy')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="hover:text-[#c69c3d] transition flex items-center gap-1"
            >
              Shortlist ({shortlist.length})
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="hidden sm:inline-flex items-center gap-1 bg-[#c69c3d]/15 text-[#143d2b] border border-[#c69c3d]/40 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#c69c3d]/25"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Admin
              </Link>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-xs font-semibold text-[#143d2b] flex items-center gap-1">
                  <UserIcon className="w-3.5 h-3.5 inline" /> {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="px-3.5 py-1.5 rounded-lg border border-[#143d2b] text-[#143d2b] text-sm font-semibold hover:bg-[#143d2b] hover:text-white transition"
              >
                Sign in
              </button>
            )}

            <a
              href="tel:+918178799197"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#143d2b] text-white px-3.5 py-1.5 rounded-lg text-sm font-semibold hover:bg-[#0e2c1f] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#c69c3d]" /> +91 81787 99197
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#143d2b] via-[#1a4d36] to-[#0e2c1f] text-white py-16 px-4 relative overflow-hidden">
        <div className="hidden lg:flex pointer-events-none select-none items-center justify-center absolute right-8 xl:right-20 top-6 xl:top-8 z-0">
          <img src="/logo.jpeg" alt="Home Star Housing India Pvt. Ltd." className="h-44 sm:h-52 md:h-60 w-auto object-contain rounded-2xl bg-white p-4 shadow-xl" />
        </div>
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-[#c69c3d]/20 border border-[#c69c3d]/50 text-[#f3d991] text-xs font-semibold px-3 py-1 rounded-full mb-4">
            Resale Marketplace &middot; Greater Noida West
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-2xl leading-tight">
            Find your dream home in Greater Noida West
          </h1>
          <p className="mt-3 text-[#e5dec9] text-base sm:text-lg max-w-xl">
            {properties.length} listed resale homes across {projects.length || 4} premium projects. Transparent pricing, direct WhatsApp enquiry.
          </p>
            <div className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full bg-[#B8902E]/25 border border-[#D4AF37] text-[#F6E27A] text-sm sm:text-base font-bold tracking-wide shadow-md">
              <span>★</span>
              <span>Find property from ₹20 Lakh up to ₹10 Cr+</span>
            </div>

          {/* Search Bar */}
          <div className="mt-8 bg-white rounded-2xl p-4 shadow-xl text-gray-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">Project</label>
              <select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#143d2b]"
              >
                <option value="All">All projects</option>
                {projects.map((p) => (
                  <option key={p._id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">Unit / Ref</label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. B1-1505"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#143d2b]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">Budget</label>
              <select
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#143d2b]"
              >
                <option value="All">Any Budget</option>
                <option value="2000000">Up to ₹20 Lakh</option>
                <option value="3500000">Up to ₹35 Lakh</option>
                <option value="5000000">Up to ₹50 Lakh</option>
                <option value="7500000">Up to ₹75 Lakh</option>
                <option value="10000000">Up to ₹1 Cr</option>
                <option value="15000000">Up to ₹1.50 Cr</option>
                <option value="20000000">Up to ₹2 Cr</option>
                <option value="30000000">Up to ₹3 Cr</option>
                <option value="50000000">Up to ₹5 Cr</option>
                <option value="100000000">Up to ₹10 Cr</option>
                <option value="999000000">₹10 Cr+</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">BHK</label>
              <select
                value={bhkFilter}
                onChange={(e) => setBhkFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#143d2b]"
              >
                <option value="All">All Configurations</option>
                <optgroup label="Apartments">
                  <option value="1BHK">1 BHK</option>
                  <option value="2BHK">2 BHK</option>
                  <option value="3BHK">3 BHK</option>
                  <option value="3BHK + Servant Room">3 BHK + Servant Room</option>
                  <option value="4BHK">4 BHK</option>
                  <option value="4BHK + Servant Room">4 BHK + Servant Room</option>
                  <option value="5 Bedroom">5 Bedroom</option>
                </optgroup>
                <optgroup label="Villas">
                  <option value="2BHK Villa">2 BHK Villa</option>
                  <option value="3BHK Villa">3 BHK Villa</option>
                  <option value="4BHK Villa">4 BHK Villa</option>
                  <option value="5BHK Villa">5 BHK Villa</option>
                </optgroup>
                <optgroup label="Luxury & Others">
                  <option value="Farm House">Farm House</option>
                  <option value="Penthouse">Penthouse</option>
                </optgroup>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => document.getElementById('buy')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full bg-[#c69c3d] hover:bg-[#b58c32] text-[#0e2c1f] font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Search className="w-4 h-4" /> Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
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
                  className="bg-white rounded-2xl border border-[#e5dec9] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                >
                  <div className="relative h-40 bg-gradient-to-br from-[#1b4d37] to-[#0e2c1f] p-4 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between">
                      <span className="bg-[#c69c3d] text-[#0e2c1f] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        {p.status || 'Resale'}
                      </span>
                      <button
                        onClick={() => toggleShortlist(p._id)}
                        className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
                        title="Save to shortlist"
                      >
                        <Heart className={`w-4 h-4 ${saved ? 'fill-[#f3d991] text-[#f3d991]' : 'text-white'}`} />
                      </button>
                    </div>
                    <div>
                      <div className="text-xs text-[#e5dec9] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#c69c3d]" /> {p.location}
                      </div>
                      <div className="font-bold text-base truncate">{p.project}</div>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-extrabold text-[#143d2b] text-lg">{p.unitRef}</span>
                      <span className="bg-[#f8f6f0] border border-[#e5dec9] text-[#143d2b] text-xs font-bold px-2.5 py-1 rounded-md">
                        {p.bhk}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center bg-[#f8f6f0] rounded-xl p-2.5 mb-4">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-gray-500">Floor</div>
                        <div className="text-sm font-bold text-[#143d2b]">{p.floor}</div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-gray-500">Area</div>
                        <div className="text-sm font-bold text-[#143d2b]">{p.areaSqFt} ft&sup2;</div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-gray-500">Rate</div>
                        <div className="text-sm font-bold text-[#143d2b]">{INR(p.ratePerSqFt)}</div>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-3 mb-4">
                      <div className="text-[11px] font-semibold text-gray-500">Total Price</div>
                      <div className="text-2xl font-extrabold text-[#143d2b]">{INR(p.totalPrice)}</div>
                      <div className="text-xs text-gray-500">
                        {INR(p.ratePerSqFt)}/sq ft &times; {p.areaSqFt} sq ft
                      </div>
                    </div>

                    <div className="mt-auto grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setSelectedUnit(p)}
                        className="border border-[#143d2b] text-[#143d2b] font-semibold text-sm py-2 rounded-lg hover:bg-[#f8f6f0] transition"
                      >
                        Details
                      </button>
                      <a
                        href={enquiryLink(p)}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-[#143d2b] text-white font-semibold text-sm py-2 rounded-lg hover:bg-[#0e2c1f] transition flex items-center justify-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#c69c3d]" /> Enquire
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
      <section id="projects" className="bg-white border-y border-[#e5dec9] py-12 px-4 sm:px-6 relative overflow-hidden">
        <div className="hidden lg:flex pointer-events-none select-none items-center justify-center absolute right-8 xl:right-20 top-6 xl:top-8 z-0">
          
        </div>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-extrabold text-[#143d2b] mb-2">Our Projects</h2>
          <p className="text-sm text-gray-600 mb-6">Resale inventory across premium societies in Greater Noida West.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projects.map((proj) => {
              const count = properties.filter((u) => u.project === proj.name).length;
              return (
                <div key={proj._id} className="bg-[#f8f6f0] border border-[#e5dec9] rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <Building2 className="w-7 h-7 text-[#c69c3d] mb-3" />
                    <h3 className="font-bold text-[#143d2b] text-base">{proj.name}</h3>
                    <p className="text-xs text-gray-600 mt-1">{proj.location}</p>
                    <p className="text-sm font-bold text-[#143d2b] mt-3">
                      {count} units from {INR(proj.startingRate)}/sq ft
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setProjectFilter(proj.name);
                        document.getElementById('buy')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full bg-[#143d2b] text-white text-xs font-bold py-2 rounded-lg hover:bg-[#0e2c1f]"
                    >
                      View Units
                    </button>
                    <a
                      href={proj.brochureUrl || `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(`Please share brochure and floor plan PDF for ${proj.name}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full border border-[#c69c3d] text-[#143d2b] text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1 hover:bg-[#c69c3d]/10"
                    >
                      <FileText className="w-3.5 h-3.5" /> {proj.brochureUrl ? "View Brochure PDF" : "Request Brochure PDF"}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sell Section */}
      <section id="sell" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 w-full relative overflow-hidden">
        <div className="hidden lg:flex pointer-events-none select-none items-center justify-center absolute right-8 xl:right-20 top-6 xl:top-8 z-0">
          
        </div>
        <div className="bg-[#143d2b] text-white rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-[#f3d991] text-xs font-bold uppercase tracking-wider">Sell your home</span>
            <h2 className="text-3xl font-extrabold mt-2">List your property for resale</h2>
            <p className="text-[#e5dec9] mt-3 text-sm leading-relaxed">
              Own a flat in Greater Noida West and want to sell? Send us your details on WhatsApp &mdash; our team will guide you through valuation and listing.
            </p>
            <a
              href={sellerLink}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#c69c3d] text-[#0e2c1f] font-bold px-6 py-3 rounded-xl hover:bg-[#d8af4f] transition"
            >
              <MessageCircle className="w-4 h-4" /> Sale your flat +91 81787 99197
            </a>
              <div className="mt-4 text-xs sm:text-sm text-[#e5dec9] space-y-1">
                <div>Customer Care: <span className="font-bold text-white">+91 8178799197</span></div>
                <div>Timing: <span className="font-semibold text-[#F6E27A]">10 AM to 6 PM (Tuesday Closed)</span></div>
              </div>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-2xl p-6 text-sm space-y-2">
            <div className="font-bold text-[#f3d991] mb-2">Your seller request will include:</div>
            <div>&bull; Project name</div>
            <div>&bull; Unit &amp; floor</div>
            <div>&bull; Configuration (BHK)</div>
            <div>&bull; Area (sq ft)</div>
            <div>&bull; Expected rate (Rs/sq ft)</div>
            <div className="text-xs text-[#e5dec9] pt-2">Opens WhatsApp prefilled to +91 81787 99197. No login required.</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <HappyClients />

      <footer className="mt-auto bg-[#0e2c1f] text-[#e5dec9] py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-2">
          <Logo variant="footer" />
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-extrabold text-white text-lg">Home Star Housing India Pvt. Ltd.</div>
            <p className="mt-2 text-xs text-[#cbd5ce]">
              Independent resale home marketplace for Greater Noida West. Prices and availability are subject to confirmation.
            </p>
          </div>
          <div>
            <div className="font-bold text-[#f3d991] mb-2">Explore</div>
            <div className="space-y-1 text-xs">
              <div><a href="#buy" className="hover:text-white">Buy Resale Homes</a></div>
              <div><a href="#projects" className="hover:text-white">Our Projects</a></div>
              <div><a href="#sell" className="hover:text-white">Sell Your Home</a></div>
            </div>
          </div>
          <div>
            <div className="font-bold text-[#f3d991] mb-2">Contact</div>
            <div className="text-xs space-y-1">
              <div>Gaur City Mall, 12th Floor, Office No. 12105, Greater Noida West</div>
              <div>Phone / WhatsApp: +91 81787 99197</div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-8 pt-4 text-xs text-center text-[#9eb0a5]">
          &copy; 2026 Home Star Housing India Pvt. Ltd. All rights reserved.
        </div>
      </footer>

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
