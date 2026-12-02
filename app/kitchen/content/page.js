"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FolderKanban,
  Users,
  Tag,
  Save,
  LogOut,
  Menu,
  X,
  Upload,
  Trash2,
  Plus,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "team", label: "Team", icon: Users },
  { id: "plans", label: "Pricing Plans", icon: Tag },
];

export default function AdminPage() {
  const [data, setData] = useState({ projects: [], team: [], plans: [] });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ text: "", type: "" }); // type: "success"|"error"|"loading"
  const [activeTab, setActiveTab] = useState("projects");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/content")
      .then((res) => {
        if (res.status === 401) {
          router.push("/kitchen/login");
        }
        return res.json();
      })
      .then((json) => {
        setData({ projects: [], team: [], plans: [], ...(json || {}) });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  const handleSave = async () => {
    setSaving(true);
    setStatus({ text: "Saving changes…", type: "loading" });
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setStatus({ text: "Saved successfully!", type: "success" });
      else setStatus({ text: "Error saving.", type: "error" });
    } catch {
      setStatus({ text: "Error saving.", type: "error" });
    }
    setSaving(false);
    setTimeout(() => setStatus({ text: "", type: "" }), 3000);
  };

  const updateItem = (key, index, field, value) => {
    setData((prev) => {
      const newList = [...(prev[key] || [])];
      newList[index] = { ...newList[index], [field]: value };
      return { ...prev, [key]: newList };
    });
  };

  const handleUploadImage = async (file, key, index) => {
    setStatus({ text: "Uploading image…", type: "loading" });
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const resData = await res.json();
      if (res.ok && resData.url) {
        updateItem(key, index, "image", resData.url);
        setStatus({ text: "Upload success!", type: "success" });
      } else {
        setStatus({ text: resData.error || "Upload failed.", type: "error" });
      }
    } catch {
      setStatus({ text: "Upload failed.", type: "error" });
    }
    setTimeout(() => setStatus({ text: "", type: "" }), 3000);
  };

  const addItem = (key, defaultObj) => {
    setData((prev) => ({ ...prev, [key]: [...(prev[key] || []), defaultObj] }));
  };

  const removeItem = (key, index) => {
    setData((prev) => {
      const newList = [...(prev[key] || [])];
      newList.splice(index, 1);
      return { ...prev, [key]: newList };
    });
  };

  const logout = async () => {
    document.cookie = "admin_token=; Max-Age=0; path=/;";
    router.push("/kitchen/login");
  };

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-zinc-400" />
          <p className="text-sm text-zinc-500 font-medium">Loading CMS…</p>
        </div>
      </div>
    );

  const activeItem = NAV_ITEMS.find((n) => n.id === activeTab);

  return (
    <div className="flex h-screen bg-zinc-50 overflow-hidden" style={{ fontFamily: "var(--font-sans, sans-serif)" }}>
      {/* ── Mobile Overlay ─────────────────────────────── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ───────────────────────────────────── */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-zinc-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-100 px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: "#051e3d" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <span className="text-sm font-bold text-zinc-900 tracking-tight">Baseec</span>
              <span className="ml-1 text-xs font-medium text-zinc-400">CMS</span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Content
          </p>
          <ul className="space-y-0.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <li key={id}>
                  <button
                    onClick={() => { setActiveTab(id); setSidebarOpen(false); }}
                    className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                    }`}
                    style={isActive ? { backgroundColor: "#051e3d" } : {}}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-zinc-400 group-hover:text-zinc-600"}`} />
                    {label}
                    {isActive && <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-60" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="shrink-0 border-t border-zinc-100 p-4">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: "#051e3d" }}>
              A
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-zinc-800">Admin</p>
              <p className="truncate text-xs text-zinc-400">baseecbase@gmail.com</p>
            </div>
            <button
              onClick={logout}
              title="Logout"
              className="rounded-md p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main Content ──────────────────────────────── */}
      <div className="flex flex-1 flex-col min-w-0 lg:ml-64">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-md p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
            >
              <Menu className="h-5 w-5" />
            </button>
            <nav className="flex items-center gap-1.5 text-sm">
              <Link href="/kitchen" className="font-medium text-zinc-900 hover:underline">Kitchen</Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
              <span className="text-zinc-500">{activeItem?.label ?? "Content Manager"}</span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {status.text && (
              <div className={`flex items-center gap-1.5 text-xs font-medium ${status.type === "success" ? "text-emerald-600" : status.type === "error" ? "text-red-500" : "text-zinc-400"}`}>
                {status.type === "success" && <CheckCircle className="h-3.5 w-3.5" />}
                {status.type === "error" && <AlertCircle className="h-3.5 w-3.5" />}
                {status.type === "loading" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {status.text}
              </div>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: "#051e3d" }}
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Changes
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {/* Tab switcher */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === id
                    ? "border-transparent text-white shadow-sm"
                    : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:text-zinc-800"
                }`}
                style={activeTab === id ? { backgroundColor: "#051e3d", borderColor: "#051e3d" } : {}}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          {/* ── PROJECTS TAB ── */}
          {activeTab === "projects" && (
            <div className="space-y-4">
              {data.projects?.map((item, i) => (
                <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Project #{i + 1}</span>
                    <button onClick={() => removeItem("projects", i)} className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors">
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Title</span>
                      <input className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.title} onChange={(e) => updateItem("projects", i, "title", e.target.value)} />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Type / Category</span>
                      <input className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.type} onChange={(e) => updateItem("projects", i, "type", e.target.value)} />
                    </label>
                    <label className="block md:col-span-2">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Detail / Description</span>
                      <input className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.detail} onChange={(e) => updateItem("projects", i, "detail", e.target.value)} />
                    </label>
                    <div className="md:col-span-2">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Project Image</span>
                      <div className="flex items-center gap-3">
                        {item.image && <img src={item.image} alt="Preview" className="h-14 w-14 shrink-0 rounded-lg border border-zinc-200 bg-zinc-100 object-cover" />}
                        <input type="text" className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.image} onChange={(e) => updateItem("projects", i, "image", e.target.value)} placeholder="Image URL or upload" />
                        <label className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-50 transition">
                          <Upload className="h-3.5 w-3.5" /> Upload
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => { if (e.target.files?.[0]) handleUploadImage(e.target.files[0], "projects", i); }} />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={() => addItem("projects", { title: "New Project", type: "Category", detail: "Description", image: "" })} className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-zinc-200 py-4 text-sm font-semibold text-zinc-400 transition hover:border-zinc-300 hover:text-zinc-600">
                <Plus className="h-4 w-4" /> Add Project
              </button>
            </div>
          )}

          {/* ── TEAM TAB ── */}
          {activeTab === "team" && (
            <div className="space-y-4">
              {data.team?.map((item, i) => (
                <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Member #{i + 1}</span>
                    <button onClick={() => removeItem("team", i)} className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors">
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Name</span>
                      <input className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.name} onChange={(e) => updateItem("team", i, "name", e.target.value)} />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Role / Position</span>
                      <input className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.role} onChange={(e) => updateItem("team", i, "role", e.target.value)} />
                    </label>
                    <div className="md:col-span-2">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Avatar Image</span>
                      <div className="flex items-center gap-3">
                        {item.image ? (
                          <img src={item.image} alt="Avatar" className="h-14 w-14 shrink-0 rounded-full border border-zinc-200 bg-zinc-100 object-cover" />
                        ) : (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-lg font-bold text-zinc-400">
                            {item.name?.[0] ?? "?"}
                          </div>
                        )}
                        <input type="text" className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.image} onChange={(e) => updateItem("team", i, "image", e.target.value)} placeholder="Image URL or upload" />
                        <label className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-50 transition">
                          <Upload className="h-3.5 w-3.5" /> Upload
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => { if (e.target.files?.[0]) handleUploadImage(e.target.files[0], "team", i); }} />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={() => addItem("team", { name: "New Member", role: "Role", image: "" })} className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-zinc-200 py-4 text-sm font-semibold text-zinc-400 transition hover:border-zinc-300 hover:text-zinc-600">
                <Plus className="h-4 w-4" /> Add Team Member
              </button>
            </div>
          )}

          {/* ── PLANS TAB ── */}
          {activeTab === "plans" && (
            <div className="space-y-4">
              {data.plans?.map((item, i) => (
                <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Plan #{i + 1}</span>
                      {item.highlight && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700">Highlighted</span>}
                    </div>
                    <button onClick={() => removeItem("plans", i)} className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors">
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Plan Title</span>
                      <input className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.title} onChange={(e) => updateItem("plans", i, "title", e.target.value)} />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Price Range</span>
                      <input className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.range} onChange={(e) => updateItem("plans", i, "range", e.target.value)} />
                    </label>
                    <label className="block md:col-span-2">
                      <span className="mb-1.5 block text-xs font-semibold text-zinc-600">Description</span>
                      <input className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white" value={item.description} onChange={(e) => updateItem("plans", i, "description", e.target.value)} />
                    </label>
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 transition hover:bg-amber-50 md:col-span-2">
                      <input type="checkbox" className="h-4 w-4 rounded" checked={item.highlight} onChange={(e) => updateItem("plans", i, "highlight", e.target.checked)} />
                      <div>
                        <p className="text-sm font-semibold text-zinc-800">Highlight this plan</p>
                        <p className="text-xs text-zinc-400">Shows as a featured / recommended card on the pricing page</p>
                      </div>
                    </label>
                  </div>
                </div>
              ))}
              <button onClick={() => addItem("plans", { title: "New Plan", description: "Description", range: "IDR X", highlight: false })} className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-zinc-200 py-4 text-sm font-semibold text-zinc-400 transition hover:border-zinc-300 hover:text-zinc-600">
                <Plus className="h-4 w-4" /> Add Pricing Plan
              </button>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="shrink-0 border-t border-zinc-200 bg-white px-6 py-3">
          <p className="text-xs text-zinc-400">
            {new Date().getFullYear()} &copy; Baseec Tech &mdash; Content Management System
          </p>
        </footer>
      </div>
    </div>
  );
}
