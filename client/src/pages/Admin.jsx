import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, ArrowLeft, ShieldCheck } from 'lucide-react';
import API from '../api';
import Logo from '../components/Logo';

const INR = (n) => '\u20B9' + Number(n || 0).toLocaleString('en-IN');

export default function Admin() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('hs_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const [properties, setProperties] = useState([]);
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    project: 'Amrapali Adarsh Awas Yojna',
    location: 'Greater Noida West',
    unitRef: '',
    bhk: '2BHK',
    floor: '',
    areaSqFt: '',
    ratePerSqFt: '',
    status: 'Available',
    transferCharges: 'No',
  });

  const loadData = async () => {
    const [p1, p2] = await Promise.all([API.get('/properties'), API.get('/projects')]);
    setProperties(p1.data);
    setProjects(p2.data);
  };

  useEffect(() => {
    if (user?.role === 'admin') loadData();
  }, [user]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const { data } = await API.post('/auth/login', loginForm);
      if (data.user.role !== 'admin') {
        setLoginError('This account does not have admin access.');
        return;
      }
      localStorage.setItem('hs_token', data.token);
      localStorage.setItem('hs_user', JSON.stringify(data.user));
      setUser(data.user);
    } catch (err) {
      setLoginError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  const handleAddProperty = async (e) => {
    e.preventDefault();
    try {
      await API.post('/properties', form);
      setForm({ ...form, unitRef: '', floor: '', areaSqFt: '', ratePerSqFt: '' });
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add property');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this property?')) return;
    await API.delete(`/properties/${id}`);
    loadData();
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#f8f6f0] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl border border-[#e5dec9] w-full max-w-md p-8">
          <div className="flex justify-center mb-4"><Logo className="h-12" /></div>
          <h1 className="text-xl font-extrabold text-center text-[#143d2b] flex items-center justify-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#c69c3d]" /> Admin Login
          </h1>
          <form onSubmit={handleAdminLogin} className="mt-6 space-y-4">
            {loginError && <div className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{loginError}</div>}
            <input
              type="email"
              required
              placeholder="Admin email"
              value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
            <button type="submit" className="w-full bg-[#143d2b] text-white font-bold py-2.5 rounded-lg hover:bg-[#0e2c1f]">
              Login to Dashboard
            </button>
          </form>
          <div className="text-center mt-4">
            <Link to="/" className="text-xs font-semibold text-[#143d2b] underline">Back to website</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f6f0]">
      <header className="bg-[#143d2b] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="font-bold">Home Star Admin Panel</div>
            <div className="text-xs text-[#e5dec9]">{properties.length} properties &middot; {projects.length} projects</div>
          </div>
        </div>
        <button
          onClick={() => { localStorage.removeItem('hs_token'); localStorage.removeItem('hs_user'); setUser(null); }}
          className="text-xs bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg font-semibold"
        >
          Logout
        </button>
      </header>

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Add Property */}
        <form onSubmit={handleAddProperty} className="bg-white rounded-2xl border border-[#e5dec9] p-6 shadow-sm">
          <h2 className="font-bold text-[#143d2b] mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#c69c3d]" /> Add New Resale Unit
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              value={form.project}
              onChange={(e) => setForm({ ...form, project: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              {projects.map((p) => <option key={p._id} value={p.name}>{p.name}</option>)}
            </select>
            <input required placeholder="Unit Ref (e.g. B2-1204)" value={form.unitRef} onChange={(e) => setForm({ ...form, unitRef: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            <input required placeholder="BHK (e.g. 3BHK-2T)" value={form.bhk} onChange={(e) => setForm({ ...form, bhk: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            <input required placeholder="Floor (e.g. 12)" value={form.floor} onChange={(e) => setForm({ ...form, floor: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            <input required type="number" placeholder="Area (sq ft)" value={form.areaSqFt} onChange={(e) => setForm({ ...form, areaSqFt: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            <input required type="number" placeholder="Rate (Rs/sq ft)" value={form.ratePerSqFt} onChange={(e) => setForm({ ...form, ratePerSqFt: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option value="Available">Available</option>
              <option value="Hold">Hold</option>
              <option value="Sold">Sold</option>
            </select>
            <button type="submit" className="bg-[#143d2b] text-white font-bold rounded-lg py-2 hover:bg-[#0e2c1f]">
              Add Unit
            </button>
          </div>
        </form>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-[#e5dec9] overflow-x-auto shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#f8f6f0] text-[#143d2b] text-xs uppercase">
              <tr>
                <th className="p-3">Project</th>
                <th className="p-3">Unit</th>
                <th className="p-3">BHK</th>
                <th className="p-3">Floor</th>
                <th className="p-3">Area</th>
                <th className="p-3">Rate</th>
                <th className="p-3">Total</th>
                <th className="p-3">Transfer</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((p) => (
                <tr key={p._id} className="border-t border-gray-100">
                  <td className="p-3 font-medium">{p.project}</td>
                  <td className="p-3 font-bold text-[#143d2b]">{p.unitRef}</td>
                  <td className="p-3">{p.bhk}</td>
                  <td className="p-3">{p.floor}</td>
                  <td className="p-3">{p.areaSqFt} ft&sup2;</td>
                  <td className="p-3">{INR(p.ratePerSqFt)}</td>
                  <td className="p-3 font-bold">{INR(p.totalPrice)}</td>
                  <td className="p-3 text-xs font-semibold">{p.transferCharges === "Yes" ? "Yes (Excl.)" : "No (Incl.)"}</td>
                  <td className="p-3"><span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#143d2b]/10 text-[#143d2b]">{p.status}</span></td>
                  <td className="p-3 text-right">
                    <button onClick={() => handleDelete(p._id)} className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
