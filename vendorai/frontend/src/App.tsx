import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles, Send, Package, Users, MessageSquare, LogOut,
  TrendingUp, Plus, Star, Phone, BarChart3, ShoppingBag,
  Zap, Globe, ArrowRight, Eye, EyeOff, Shield, Activity,
  CheckCircle, XCircle, Clock, AlertTriangle, Settings,
  Search, Filter, ChevronDown, Bell, Cpu, Database,
  RefreshCw, UserCheck, UserX, Store, DollarSign
} from "lucide-react";

/* ══════════════════════════════════════════════
   TYPES
══════════════════════════════════════════════ */
type Role = "vendor" | "admin";

interface Product {
  id: string; name: string; price: number;
  stock_quantity: number; is_available: boolean;
}

interface ChatMsg {
  role: "user" | "assistant"; text: string;
  intent?: string; language?: string;
}

interface VendorRow {
  id: string; name: string; owner: string; city: string;
  type: string; status: "active" | "pending" | "suspended";
  joined: string; conversations: number; rating: number;
}

/* ══════════════════════════════════════════════
   SHARED UI PRIMITIVES
══════════════════════════════════════════════ */
const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-2xl ${className}`}>
    {children}
  </div>
);

const Badge = ({ label, color }: { label: string; color: string }) => (
  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${color}`}>
    {label}
  </span>
);

const StatCard = ({
  icon, label, value, sub, color
}: { icon: React.ReactNode; label: string; value: string | number; sub?: string; color: string }) => (
  <Card className="p-5 flex items-center gap-4 hover:bg-white/[0.09] transition-all duration-200">
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-bold text-white mt-0.5">{value}</p>
      {sub && <p className="text-[10px] text-slate-500 mt-0.5">{sub}</p>}
    </div>
  </Card>
);

const InputField = ({
  label, type = "text", value, onChange, placeholder, icon
}: {
  label: string; type?: string; value: string;
  onChange: (v: string) => void; placeholder: string; icon?: React.ReactNode;
}) => {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">{icon}</div>}
        <input
          type={isPassword && !show ? "password" : "text"}
          value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className={`w-full bg-white/[0.06] border border-white/10 rounded-xl text-sm text-white
            placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50
            focus:border-indigo-500/50 transition-all duration-200 py-3
            ${icon ? "pl-10" : "pl-4"} ${isPassword ? "pr-10" : "pr-4"}`}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(s => !s)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition">
            {show ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        )}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════
   AUTH SCREEN
══════════════════════════════════════════════ */
function AuthScreen({ onLogin }: {
  onLogin: (id: string, name: string, role: Role) => void
}) {
  const [mode, setMode] = useState<"vendor-login" | "vendor-register" | "admin">("vendor-login");
  const [phone, setPhone] = useState("9876543210");
  const [password, setPassword] = useState("password");
  const [bName, setBName] = useState("");
  const [oName, setOName] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVendorSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      if (mode === "vendor-register") {
        const res = await fetch("http://localhost:8080/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, password, business_name: bName, owner_name: oName, business_type: "Grocery" }),
        });
        if (!res.ok) throw new Error(await res.text());
        setMode("vendor-login"); return;
      }
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      if (!res.ok) throw new Error("Invalid credentials");
      const data = await res.json();
      onLogin(data.vendor_id, data.business_name, "vendor");
    } catch (err: any) {
      // Demo fallback
      if (phone === "9876543210") {
        onLogin("demo-vendor-1", "Demo Grocery Store", "vendor");
      } else {
        setError(err.message || "Login failed");
      }
    } finally { setLoading(false); }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    if (adminPass === "admin123" || adminPass === "password") {
      onLogin("admin-001", "Platform Admin", "admin");
    } else {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div className="min-h-screen bg-[#080B14] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-[100px] pointer-events-none" />
      {mode === "admin" && (
        <div className="absolute top-[30%] right-[-5%] w-[300px] h-[300px] bg-rose-600/10 rounded-full blur-[100px] pointer-events-none" />
      )}

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl shadow-lg mb-4 transition-all duration-300 ${
            mode === "admin"
              ? "bg-gradient-to-br from-rose-500 to-orange-600 shadow-rose-500/30"
              : "bg-gradient-to-br from-indigo-500 to-violet-600 shadow-indigo-500/30"
          }`}>
            {mode === "admin" ? <Shield size={26} className="text-white" /> : <Sparkles size={26} className="text-white" />}
          </div>
          <h1 className="text-3xl font-bold text-white">VendorAI</h1>
          <p className="text-slate-400 text-sm mt-1">
            {mode === "admin" ? "Super Admin Console" : "Your 24/7 multilingual business assistant"}
          </p>
        </div>

        <Card className="p-8 shadow-2xl shadow-black/40">
          {/* Mode tabs */}
          <div className="flex bg-white/[0.05] rounded-xl p-1 mb-6 gap-1">
            <button onClick={() => { setMode("vendor-login"); setError(""); }}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-1.5 ${
                mode !== "admin" ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30" : "text-slate-400 hover:text-white"
              }`}>
              <Store size={13} /> Vendor
            </button>
            <button onClick={() => { setMode("admin"); setError(""); }}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-1.5 ${
                mode === "admin" ? "bg-rose-600 text-white shadow-md shadow-rose-500/30" : "text-slate-400 hover:text-white"
              }`}>
              <Shield size={13} /> Admin
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs font-medium text-center">
              {error}
            </div>
          )}

          {/* ── Vendor Forms ── */}
          {mode !== "admin" && (
            <>
              <div className="flex bg-white/[0.04] rounded-lg p-0.5 mb-5 gap-0.5 text-xs">
                {(["vendor-login", "vendor-register"] as const).map(m => (
                  <button key={m} onClick={() => setMode(m)}
                    className={`flex-1 py-2 rounded-md font-semibold transition-all ${
                      mode === m ? "bg-white/10 text-white" : "text-slate-500 hover:text-slate-300"
                    }`}>
                    {m === "vendor-login" ? "Login" : "Register"}
                  </button>
                ))}
              </div>
              <form onSubmit={handleVendorSubmit} className="space-y-4">
                {mode === "vendor-register" && (
                  <>
                    <InputField label="Business Name" value={bName} onChange={setBName} placeholder="e.g. Chennai Fresh Mart" />
                    <InputField label="Owner Name" value={oName} onChange={setOName} placeholder="e.g. Arun Murugan" />
                  </>
                )}
                <InputField label="Phone Number" value={phone} onChange={setPhone} placeholder="e.g. 9876543210" icon={<Phone size={14} />} />
                <InputField label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
                <button type="submit" disabled={loading}
                  className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500
                    hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all duration-200
                    disabled:opacity-50 flex items-center justify-center gap-2">
                  {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (
                    <>{mode === "vendor-register" ? "Create Account" : "Sign In"} <ArrowRight size={16} /></>
                  )}
                </button>
              </form>
              {mode === "vendor-login" && (
                <p className="text-center text-xs text-slate-600 mt-4">
                  Demo: <span className="text-slate-400 font-mono">9876543210</span> / any password
                </p>
              )}
            </>
          )}

          {/* ── Admin Form ── */}
          {mode === "admin" && (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-2">
                <AlertTriangle size={14} className="text-amber-400 mt-0.5 shrink-0" />
                <p className="text-xs text-amber-300">Restricted access — Authorised personnel only.</p>
              </div>
              <InputField label="Admin Email / ID" value="admin@vendorai.in" onChange={() => {}} placeholder="admin@vendorai.in" icon={<Shield size={14} />} />
              <InputField label="Admin Password" type="password" value={adminPass} onChange={setAdminPass} placeholder="••••••••" />
              <button type="submit"
                className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500
                  hover:to-orange-500 text-white font-semibold text-sm shadow-lg shadow-rose-500/30 transition-all duration-200
                  flex items-center justify-center gap-2">
                Access Admin Console <Shield size={15} />
              </button>
              <p className="text-center text-xs text-slate-600 mt-1">
                Demo password: <span className="text-slate-400 font-mono">admin123</span>
              </p>
            </form>
          )}
        </Card>

        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {["Tamil / Hindi / English", "AI-Powered", "Multi-tenant SaaS"].map(f => (
            <span key={f} className="text-xs text-slate-500 bg-white/[0.04] border border-white/[0.06] px-3 py-1 rounded-full">{f}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   ADMIN DASHBOARD
══════════════════════════════════════════════ */
const MOCK_VENDORS: VendorRow[] = [
  { id: "v1", name: "Chennai Fresh Mart", owner: "Arun M.", city: "Chennai", type: "Grocery", status: "active", joined: "2024-01-10", conversations: 340, rating: 4.7 },
  { id: "v2", name: "Annamalai Vegetables", owner: "Karthik R.", city: "Coimbatore", type: "Vegetable", status: "active", joined: "2024-02-14", conversations: 210, rating: 4.5 },
  { id: "v3", name: "Ravi Mobile Repairs", owner: "Ravi K.", city: "Madurai", type: "Mobile Repair", status: "pending", joined: "2024-05-01", conversations: 0, rating: 0 },
  { id: "v4", name: "Priya Bakery", owner: "Priya S.", city: "Trichy", type: "Bakery", status: "active", joined: "2024-03-22", conversations: 180, rating: 4.8 },
  { id: "v5", name: "Kumar Electronics", owner: "Kumar V.", city: "Salem", type: "Electronics", status: "suspended", joined: "2024-01-30", conversations: 90, rating: 3.2 },
  { id: "v6", name: "Meena Tea Shop", owner: "Meena L.", city: "Chennai", type: "Tea Shop", status: "active", joined: "2024-04-11", conversations: 420, rating: 4.9 },
  { id: "v7", name: "Selvam Tailor", owner: "Selvam P.", city: "Erode", type: "Tailor", status: "pending", joined: "2024-05-20", conversations: 0, rating: 0 },
];

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<"overview" | "vendors" | "analytics" | "system">("overview");
  const [vendors, setVendors] = useState<VendorRow[]>(MOCK_VENDORS);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "pending" | "suspended">("all");

  const updateStatus = (id: string, status: VendorRow["status"]) =>
    setVendors(vs => vs.map(v => v.id === id ? { ...v, status } : v));

  const filtered = vendors.filter(v => {
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.owner.toLowerCase().includes(search.toLowerCase()) ||
      v.city.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || v.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = {
    total: vendors.length,
    active: vendors.filter(v => v.status === "active").length,
    pending: vendors.filter(v => v.status === "pending").length,
    suspended: vendors.filter(v => v.status === "suspended").length,
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <BarChart3 size={14} /> },
    { id: "vendors", label: "Vendors", icon: <Store size={14} /> },
    { id: "analytics", label: "Analytics", icon: <TrendingUp size={14} /> },
    { id: "system", label: "System", icon: <Cpu size={14} /> },
  ] as const;

  const statusBadge = (s: VendorRow["status"]) => {
    if (s === "active") return <Badge label="Active" color="bg-emerald-500/15 text-emerald-400 border-emerald-500/25" />;
    if (s === "pending") return <Badge label="Pending" color="bg-amber-500/15 text-amber-400 border-amber-500/25" />;
    return <Badge label="Suspended" color="bg-rose-500/15 text-rose-400 border-rose-500/25" />;
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-white relative">
      <div className="fixed top-[-15%] right-[-5%] w-[600px] h-[600px] bg-rose-600/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-[-20%] left-[-5%] w-[500px] h-[500px] bg-orange-600/8 rounded-full blur-[120px] pointer-events-none" />

      {/* ── Top Bar ── */}
      <header className="sticky top-0 z-30 bg-[#080B14]/80 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-orange-600 flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-white">VendorAI</span>
              <span className="ml-2 text-xs text-slate-500">/ Admin Console</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-full font-semibold">
              <Shield size={11} /> Super Admin
            </span>
            <button className="relative p-2 rounded-lg hover:bg-white/5 transition text-slate-400 hover:text-white">
              <Bell size={16} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-amber-400 rounded-full" />
            </button>
            <button onClick={onLogout}
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-rose-400 transition px-3 py-1.5 rounded-lg hover:bg-rose-500/10">
              <LogOut size={14} /><span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-6">
        {/* Tab Bar */}
        <div className="flex bg-white/[0.04] border border-white/[0.06] rounded-xl p-1 gap-1 w-fit mb-8 flex-wrap">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                tab === t.id
                  ? "bg-rose-600 text-white shadow-lg shadow-rose-500/30"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
              }`}>
              {t.icon}{t.label}
            </button>
          ))}
        </div>

        {/* ─── OVERVIEW TAB ─── */}
        {tab === "overview" && (
          <div className="space-y-8 pb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={<Store size={18} className="text-indigo-300" />} label="Total Vendors" value={counts.total} sub={`${counts.active} active`} color="bg-indigo-500/20" />
              <StatCard icon={<UserCheck size={18} className="text-emerald-300" />} label="Active Vendors" value={counts.active} color="bg-emerald-500/20" />
              <StatCard icon={<Clock size={18} className="text-amber-300" />} label="Pending Approval" value={counts.pending} color="bg-amber-500/20" />
              <StatCard icon={<MessageSquare size={18} className="text-violet-300" />} label="Total Conversations" value="1,240" sub="This month" color="bg-violet-500/20" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Recent Activity */}
              <Card className="lg:col-span-2 p-6">
                <h3 className="font-bold text-white mb-5 flex items-center gap-2">
                  <Activity size={16} className="text-rose-400" /> Recent Activity
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: <UserCheck size={14} />, msg: "Ravi Mobile Repairs submitted for approval", time: "2h ago", color: "text-amber-400 bg-amber-500/10" },
                    { icon: <MessageSquare size={14} />, msg: "Meena Tea Shop: 42 new conversations today", time: "3h ago", color: "text-indigo-400 bg-indigo-500/10" },
                    { icon: <Star size={14} />, msg: "Priya Bakery received 5-star review", time: "5h ago", color: "text-emerald-400 bg-emerald-500/10" },
                    { icon: <AlertTriangle size={14} />, msg: "Kumar Electronics flagged for review", time: "1d ago", color: "text-rose-400 bg-rose-500/10" },
                    { icon: <Plus size={14} />, msg: "Selvam Tailor registered on platform", time: "2d ago", color: "text-violet-400 bg-violet-500/10" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] transition">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-300 leading-tight">{item.msg}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Stats */}
              <div className="space-y-4">
                <Card className="p-5">
                  <h3 className="font-bold text-white mb-4 flex items-center gap-2 text-sm">
                    <Globe size={14} className="text-violet-400" /> By City
                  </h3>
                  {[
                    { city: "Chennai", count: 2 },
                    { city: "Coimbatore", count: 1 },
                    { city: "Madurai", count: 1 },
                    { city: "Trichy", count: 1 },
                    { city: "Others", count: 2 },
                  ].map(c => (
                    <div key={c.city} className="flex items-center justify-between mb-2.5">
                      <span className="text-xs text-slate-400">{c.city}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                          <div className="h-full bg-rose-500 rounded-full" style={{ width: `${(c.count / counts.total) * 100}%` }} />
                        </div>
                        <span className="text-xs text-slate-500 w-3 text-right">{c.count}</span>
                      </div>
                    </div>
                  ))}
                </Card>

                <Card className="p-5">
                  <h3 className="font-bold text-white mb-4 text-sm flex items-center gap-2">
                    <Package size={14} className="text-indigo-400" /> By Category
                  </h3>
                  {[
                    { type: "Grocery", pct: 29 },
                    { type: "Bakery", pct: 14 },
                    { type: "Tea Shop", pct: 14 },
                    { type: "Others", pct: 43 },
                  ].map(c => (
                    <div key={c.type} className="flex items-center justify-between mb-2.5">
                      <span className="text-xs text-slate-400">{c.type}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${c.pct}%` }} />
                        </div>
                        <span className="text-xs text-slate-500 w-6 text-right">{c.pct}%</span>
                      </div>
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* ─── VENDORS TAB ─── */}
        {tab === "vendors" && (
          <div className="pb-12 space-y-5">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search vendors by name, owner, or city…"
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white
                    placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-rose-500/40 transition" />
              </div>
              <div className="flex gap-2 flex-wrap">
                {(["all", "active", "pending", "suspended"] as const).map(s => (
                  <button key={s} onClick={() => setFilterStatus(s)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all capitalize ${
                      filterStatus === s
                        ? "bg-rose-600 border-rose-500 text-white"
                        : "bg-white/[0.04] border-white/[0.08] text-slate-400 hover:text-white"
                    }`}>
                    {s} {s !== "all" && <span className="ml-1 opacity-70">({counts[s]})</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      {["Business", "Owner", "City", "Type", "Conversations", "Rating", "Status", "Actions"].map(h => (
                        <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((v, i) => (
                      <tr key={v.id} className={`border-b border-white/[0.04] hover:bg-white/[0.04] transition ${i % 2 === 0 ? "" : "bg-white/[0.02]"}`}>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/30 to-violet-500/30 flex items-center justify-center text-xs font-bold text-indigo-300 shrink-0">
                              {v.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-white text-xs">{v.name}</p>
                              <p className="text-[10px] text-slate-500">Joined {v.joined}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-300">{v.owner}</td>
                        <td className="px-5 py-4 text-xs text-slate-300">{v.city}</td>
                        <td className="px-5 py-4 text-xs text-slate-400">{v.type}</td>
                        <td className="px-5 py-4 text-xs text-slate-300 font-mono">{v.conversations.toLocaleString()}</td>
                        <td className="px-5 py-4">
                          {v.rating > 0 ? (
                            <span className="flex items-center gap-1 text-xs text-amber-400">
                              <Star size={11} fill="currentColor" />{v.rating}
                            </span>
                          ) : <span className="text-xs text-slate-600">—</span>}
                        </td>
                        <td className="px-5 py-4">{statusBadge(v.status)}</td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1.5">
                            {v.status !== "active" && (
                              <button onClick={() => updateStatus(v.id, "active")}
                                title="Approve"
                                className="w-7 h-7 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-400 flex items-center justify-center transition">
                                <CheckCircle size={13} />
                              </button>
                            )}
                            {v.status !== "suspended" && (
                              <button onClick={() => updateStatus(v.id, "suspended")}
                                title="Suspend"
                                className="w-7 h-7 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-400 flex items-center justify-center transition">
                                <XCircle size={13} />
                              </button>
                            )}
                            {v.status === "suspended" && (
                              <button onClick={() => updateStatus(v.id, "pending")}
                                title="Set Pending"
                                className="w-7 h-7 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 text-amber-400 flex items-center justify-center transition">
                                <Clock size={13} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div className="text-center py-12 text-slate-600 text-sm">No vendors match your search.</div>
                )}
              </div>
              <div className="px-5 py-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-600">
                <span>Showing {filtered.length} of {vendors.length} vendors</span>
                <span>Page 1 of 1</span>
              </div>
            </Card>
          </div>
        )}

        {/* ─── ANALYTICS TAB ─── */}
        {tab === "analytics" && (
          <div className="pb-12 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={<MessageSquare size={18} className="text-indigo-300" />} label="Total Chats" value="1,240" sub="+18% vs last month" color="bg-indigo-500/20" />
              <StatCard icon={<Users size={18} className="text-violet-300" />} label="Unique Customers" value="863" sub="Across all vendors" color="bg-violet-500/20" />
              <StatCard icon={<TrendingUp size={18} className="text-emerald-300" />} label="Avg Conversion" value="29.4%" color="bg-emerald-500/20" />
              <StatCard icon={<Star size={18} className="text-amber-300" />} label="Avg Rating" value="4.6 ★" color="bg-amber-500/20" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card className="p-6">
                <h3 className="font-bold text-white mb-5 text-sm flex items-center gap-2">
                  <BarChart3 size={15} className="text-rose-400" /> Conversations by Language
                </h3>
                {[
                  { lang: "Tamil", pct: 48, count: 595 },
                  { lang: "English", pct: 33, count: 409 },
                  { lang: "Hindi", pct: 19, count: 236 },
                ].map(l => (
                  <div key={l.lang} className="mb-5">
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-slate-300 font-medium">{l.lang}</span>
                      <span className="text-slate-500">{l.count.toLocaleString()} ({l.pct}%)</span>
                    </div>
                    <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-rose-500 to-orange-500 rounded-full transition-all duration-700" style={{ width: `${l.pct}%` }} />
                    </div>
                  </div>
                ))}
              </Card>

              <Card className="p-6">
                <h3 className="font-bold text-white mb-5 text-sm flex items-center gap-2">
                  <Zap size={15} className="text-amber-400" /> Top Intents Detected
                </h3>
                {[
                  { intent: "price_inquiry", count: 423, color: "bg-indigo-500" },
                  { intent: "availability_check", count: 310, color: "bg-violet-500" },
                  { intent: "order_placement", count: 256, color: "bg-emerald-500" },
                  { intent: "business_hours", count: 147, color: "bg-amber-500" },
                  { intent: "complaint", count: 104, color: "bg-rose-500" },
                ].map(item => (
                  <div key={item.intent} className="flex items-center gap-3 mb-3">
                    <div className={`w-2 h-2 rounded-full ${item.color} shrink-0`} />
                    <span className="text-xs text-slate-400 font-mono flex-1">{item.intent}</span>
                    <span className="text-xs text-slate-300 font-semibold">{item.count}</span>
                    <div className="w-24 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${(item.count / 423) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </Card>
            </div>

            {/* Top performers */}
            <Card className="p-6">
              <h3 className="font-bold text-white mb-5 text-sm flex items-center gap-2">
                <Star size={15} className="text-amber-400" /> Top Performing Vendors
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {vendors.filter(v => v.status === "active").sort((a, b) => b.conversations - a.conversations).slice(0, 3).map((v, i) => (
                  <div key={v.id} className="p-4 bg-white/[0.04] border border-white/[0.06] rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs font-black ${i === 0 ? "text-amber-400" : i === 1 ? "text-slate-300" : "text-orange-400"}`}>#{i + 1}</span>
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500/30 to-violet-500/30 flex items-center justify-center text-xs font-bold text-indigo-300">
                        {v.name.charAt(0)}
                      </div>
                    </div>
                    <p className="text-xs font-bold text-white">{v.name}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{v.city} · {v.type}</p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.06]">
                      <span className="text-xs text-slate-400">{v.conversations} chats</span>
                      <span className="text-xs text-amber-400 flex items-center gap-1"><Star size={10} fill="currentColor" />{v.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ─── SYSTEM TAB ─── */}
        {tab === "system" && (
          <div className="pb-12 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={<Activity size={18} className="text-emerald-300" />} label="API Uptime" value="99.8%" sub="Last 30 days" color="bg-emerald-500/20" />
              <StatCard icon={<Cpu size={18} className="text-indigo-300" />} label="Avg Response" value="1.2s" sub="AI inference time" color="bg-indigo-500/20" />
              <StatCard icon={<Database size={18} className="text-violet-300" />} label="DB Size" value="2.4 GB" sub="SQLite / PostgreSQL" color="bg-violet-500/20" />
              <StatCard icon={<Zap size={18} className="text-amber-300" />} label="AI Requests" value="8,421" sub="This month" color="bg-amber-500/20" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card className="p-6">
                <h3 className="font-bold text-white mb-5 text-sm flex items-center gap-2">
                  <Activity size={15} className="text-emerald-400" /> Service Health
                </h3>
                {[
                  { name: "FastAPI Backend", status: "healthy", latency: "12ms", port: 8080 },
                  { name: "AI Chat Service", status: "healthy", latency: "820ms", port: 8001 },
                  { name: "Auth Service", status: "healthy", latency: "8ms", port: 8080 },
                  { name: "Database (SQLite)", status: "healthy", latency: "2ms", port: null },
                  { name: "WhatsApp Webhook", status: "inactive", latency: "—", port: null },
                ].map(s => (
                  <div key={s.name} className="flex items-center gap-3 py-3 border-b border-white/[0.04] last:border-0">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${s.status === "healthy" ? "bg-emerald-400 shadow-sm shadow-emerald-400/50" : "bg-slate-600"}`} />
                    <span className="flex-1 text-sm text-slate-300">{s.name}</span>
                    {s.port && <span className="text-[10px] text-slate-600 font-mono">:{s.port}</span>}
                    <span className={`text-xs font-mono ${s.status === "healthy" ? "text-emerald-400" : "text-slate-600"}`}>{s.latency}</span>
                    <span className={`text-[10px] font-semibold capitalize px-2 py-0.5 rounded-full ${
                      s.status === "healthy" ? "text-emerald-400 bg-emerald-500/10" : "text-slate-500 bg-white/[0.04]"
                    }`}>{s.status}</span>
                  </div>
                ))}
              </Card>

              <Card className="p-6">
                <h3 className="font-bold text-white mb-5 text-sm flex items-center gap-2">
                  <Settings size={15} className="text-rose-400" /> Platform Configuration
                </h3>
                <div className="space-y-4">
                  {[
                    { key: "AI Provider", value: "OpenAI GPT-4o-mini" },
                    { key: "Languages", value: "Tamil, Hindi, English" },
                    { key: "Max Vendors", value: "Unlimited (SaaS)" },
                    { key: "Auth Method", value: "JWT (HS256)" },
                    { key: "Storage", value: "SQLite → PostgreSQL" },
                    { key: "Deployment", value: "Local / Docker Ready" },
                  ].map(cfg => (
                    <div key={cfg.key} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                      <span className="text-xs text-slate-500">{cfg.key}</span>
                      <span className="text-xs text-slate-300 font-medium font-mono bg-white/[0.04] px-2.5 py-1 rounded-lg">{cfg.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Admin Quick Actions */}
            <Card className="p-6">
              <h3 className="font-bold text-white mb-5 text-sm flex items-center gap-2">
                <Zap size={15} className="text-amber-400" /> Admin Quick Actions
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Export Vendor Data", icon: <Database size={16} />, color: "hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300" },
                  { label: "Broadcast Message", icon: <Bell size={16} />, color: "hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-300" },
                  { label: "Refresh AI Cache", icon: <RefreshCw size={16} />, color: "hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300" },
                  { label: "System Settings", icon: <Settings size={16} />, color: "hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300" },
                ].map(a => (
                  <button key={a.label}
                    className={`p-4 bg-white/[0.04] border border-white/[0.08] rounded-xl flex flex-col items-center gap-2.5 text-slate-400 text-xs font-semibold text-center transition-all duration-200 ${a.color}`}>
                    {a.icon}
                    {a.label}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   VENDOR DASHBOARD
══════════════════════════════════════════════ */
function VendorDashboard({ vendorId, businessName, onLogout }: {
  vendorId: string; businessName: string; onLogout: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"overview" | "catalog" | "chat">("overview");
  const [products, setProducts] = useState<Product[]>([
    { id: "p1", name: "Ponni Rice (5kg)", price: 340, stock_quantity: 50, is_available: true },
    { id: "p2", name: "Toor Dal (1kg)", price: 120, stock_quantity: 80, is_available: true },
    { id: "p3", name: "Sunflower Oil (1L)", price: 160, stock_quantity: 30, is_available: false },
  ]);
  const [newName, setNewName] = useState(""); const [newPrice, setNewPrice] = useState(""); const [newStock, setNewStock] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "assistant", text: "வணக்கம்! I'm your AI assistant. Ask me anything in Tamil, Hindi, or English — like 'Ponni rice price enna?' or 'What are your business hours?'" }
  ]);
  const [chatInput, setChatInput] = useState(""); const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice) return;
    setProducts(prev => [...prev, { id: "p" + Date.now(), name: newName, price: parseFloat(newPrice), stock_quantity: parseInt(newStock) || 0, is_available: true }]);
    setNewName(""); setNewPrice(""); setNewStock("");
  };

  const handleChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput; setChatInput("");
    setMessages(prev => [...prev, { role: "user", text }]);
    setChatLoading(true);
    try {
      const fd = new FormData();
      fd.append("message", text); fd.append("vendor_id", vendorId); fd.append("customer_id", "demo-customer");
      const res = await fetch("http://localhost:8001/ai/chat", { method: "POST", body: fd });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", text: data.reply, intent: data.intent, language: data.language }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "⚠️ AI service offline. Start the FastAPI server on port 8001." }]);
    } finally { setChatLoading(false); }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <BarChart3 size={14} /> },
    { id: "catalog", label: "Catalog", icon: <Package size={14} /> },
    { id: "chat", label: "AI Chat", icon: <MessageSquare size={14} /> },
  ] as const;

  return (
    <div className="min-h-screen bg-[#080B14] text-white relative">
      <div className="fixed top-[-15%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-[-20%] left-[-5%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <header className="sticky top-0 z-30 bg-[#080B14]/80 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-white">VendorAI</span>
              <span className="ml-2 text-xs text-slate-500">/ {businessName}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full font-medium">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />AI Online
            </span>
            <button onClick={onLogout}
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-rose-400 transition px-3 py-1.5 rounded-lg hover:bg-rose-500/10">
              <LogOut size={14} /><span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex bg-white/[0.04] border border-white/[0.06] rounded-xl p-1 gap-1 w-fit mb-8">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30" : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
              }`}>
              {tab.icon}{tab.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div className="space-y-8 pb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={<MessageSquare size={18} className="text-indigo-300" />} label="Conversations" value="124" color="bg-indigo-500/20" />
              <StatCard icon={<Users size={18} className="text-violet-300" />} label="Total Leads" value="45" color="bg-violet-500/20" />
              <StatCard icon={<TrendingUp size={18} className="text-emerald-300" />} label="Conversion" value="32.5%" color="bg-emerald-500/20" />
              <StatCard icon={<Star size={18} className="text-amber-300" />} label="Satisfaction" value="94.2%" color="bg-amber-500/20" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <Card className="lg:col-span-2 p-6">
                <h3 className="font-bold text-white mb-5 flex items-center gap-2"><BarChart3 size={17} className="text-indigo-400" /> Business Categories</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[{ name: "Grocery Stores", icon: "🛒" }, { name: "Restaurants", icon: "🍽️" }, { name: "Salons", icon: "💇" }, { name: "Pharmacies", icon: "💊" }, { name: "Electricians", icon: "⚡" }, { name: "Tailors", icon: "🧵" }].map(s => (
                    <div key={s.name} className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 flex items-center gap-3 hover:bg-white/[0.07] transition">
                      <span className="text-xl">{s.icon}</span>
                      <span className="text-xs text-slate-300 font-medium">{s.name}</span>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="font-bold text-white mb-5 flex items-center gap-2"><Globe size={17} className="text-violet-400" /> Languages</h3>
                {[{ lang: "English", pct: 45, color: "bg-indigo-500" }, { lang: "Tamil", pct: 35, color: "bg-violet-500" }, { lang: "Hindi", pct: 20, color: "bg-emerald-500" }].map(l => (
                  <div key={l.lang} className="mb-4">
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-slate-300 font-medium">{l.lang}</span><span className="text-slate-500">{l.pct}%</span></div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className={`h-full ${l.color} rounded-full`} style={{ width: `${l.pct}%` }} />
                    </div>
                  </div>
                ))}
                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs text-slate-400"><Zap size={13} className="text-amber-400" />AI detects language automatically</div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "catalog" && (
          <div className="pb-12 space-y-6">
            <Card className="p-6">
              <h3 className="font-bold text-white mb-5 flex items-center gap-2"><Plus size={17} className="text-indigo-400" /> Add New Product</h3>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input placeholder="Product name" required value={newName} onChange={e => setNewName(e.target.value)}
                  className="sm:col-span-2 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition" />
                <input placeholder="Price (₹)" type="number" required value={newPrice} onChange={e => setNewPrice(e.target.value)}
                  className="bg-white/[0.06] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition" />
                <input placeholder="Stock qty" type="number" value={newStock} onChange={e => setNewStock(e.target.value)}
                  className="bg-white/[0.06] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition" />
                <button type="submit"
                  className="sm:col-span-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 transition-all duration-200 flex items-center justify-center gap-2">
                  <Plus size={15} /> Add to Catalog
                </button>
              </form>
            </Card>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map(p => (
                <Card key={p.id} className="p-5 hover:bg-white/[0.09] transition-all duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                      <ShoppingBag size={18} className="text-indigo-300" />
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.is_available ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" : "bg-slate-500/15 text-slate-500 border border-slate-500/20"}`}>
                      {p.is_available ? "In Stock" : "Unavailable"}
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1">{p.name}</h4>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.06]">
                    <span className="text-lg font-bold text-indigo-300">₹{p.price}</span>
                    <span className="text-xs text-slate-500">Qty: {p.stock_quantity}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "chat" && (
          <div className="pb-12">
            <Card className="flex flex-col h-[600px]">
              <div className="px-6 py-4 border-b border-white/[0.06] flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Sparkles size={17} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">AI Business Assistant</p>
                  <p className="text-xs text-slate-500">Speaks Tamil · Hindi · English</p>
                </div>
                <div className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />Online
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-br-md shadow-lg shadow-indigo-500/20"
                        : "bg-white/[0.07] border border-white/[0.08] text-slate-200 rounded-bl-md"
                    }`}>
                      <p>{msg.text}</p>
                      {msg.intent && (
                        <div className="flex gap-2 mt-2 pt-2 border-t border-white/10">
                          <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full font-semibold">{msg.intent}</span>
                          <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full font-semibold">{msg.language}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white/[0.07] border border-white/[0.08] rounded-2xl rounded-bl-md px-4 py-3">
                      <div className="flex gap-1.5">
                        {[0, 1, 2].map(i => (
                          <div key={i} className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="px-6 pb-3 flex flex-wrap gap-2">
                {["Ponni rice price enna?", "What are your hours?", "Check availability"].map(q => (
                  <button key={q} onClick={() => setChatInput(q)}
                    className="text-xs text-slate-400 bg-white/[0.04] border border-white/[0.08] hover:bg-indigo-500/10 hover:border-indigo-500/30 hover:text-indigo-300 px-3 py-1.5 rounded-full transition">
                    {q}
                  </button>
                ))}
              </div>
              <form onSubmit={handleChat} className="px-6 pb-6 flex gap-3">
                <input value={chatInput} onChange={e => setChatInput(e.target.value)}
                  placeholder="Ask in Tamil, Hindi, or English…"
                  className="flex-1 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition" />
                <button type="submit" disabled={chatLoading || !chatInput.trim()}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed shrink-0">
                  <Send size={16} className="text-white" />
                </button>
              </form>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   ROOT
══════════════════════════════════════════════ */
export default function App() {
  const [session, setSession] = useState<{ id: string; name: string; role: Role } | null>(null);

  if (!session) {
    return <AuthScreen onLogin={(id, name, role) => setSession({ id, name, role })} />;
  }
  if (session.role === "admin") {
    return <AdminDashboard onLogout={() => setSession(null)} />;
  }
  return <VendorDashboard vendorId={session.id} businessName={session.name} onLogout={() => setSession(null)} />;
}
