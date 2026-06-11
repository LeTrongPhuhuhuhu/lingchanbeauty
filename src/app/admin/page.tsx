"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type BookingEntry = {
  id: string;
  name: string;
  phone: string;
  cccd: string;
  service?: string;
  serviceName?: string;
  date: string;
  notes: string;
  facePhotoName: string;
};

type ServiceEntry = {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  category: string;
  imageUrl: string;
};

type PortfolioEntry = {
  id: string;
  title: string;
  description: string;
  afterImageUrl: string;
};

type SettingEntry = {
  id: string;
  key: string;
  value: string;
  description?: string;
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("bookings");
  const [message, setMessage] = useState<string>("");

  // Data states
  const [bookings, setBookings] = useState<BookingEntry[]>([]);
  const [services, setServices] = useState<ServiceEntry[]>([]);
  const [portfolios, setPortfolios] = useState<PortfolioEntry[]>([]);
  const [settings, setSettings] = useState<SettingEntry[]>([]);

  // Form states
  const [editingService, setEditingService] = useState<Partial<ServiceEntry> | null>(null);
  const [editingPortfolio, setEditingPortfolio] = useState<Partial<PortfolioEntry> | null>(null);
  const [editingSetting, setEditingSetting] = useState<Partial<SettingEntry> | null>(null);

  useEffect(() => {
    loadAllData();
  }, []);

  async function loadAllData() {
    try {
      // Load Settings
      const setRes = await fetch("/api/settings");
      const setData = await setRes.json();
      if (setData.success) {
        setSettings(setData.settings);
      }

      // Load Services
      const srvRes = await fetch("/api/services");
      const srvData = await srvRes.json();
      if (srvData.success) setServices(srvData.services);

      // Load Portfolio
      const portRes = await fetch("/api/portfolio");
      const portData = await portRes.json();
      if (portData.success) setPortfolios(portData.items);

      // Load Bookings (Fallback to localStorage if no API)
      const storedBookings = window.localStorage.getItem("lingchan_bookings");
      if (storedBookings) {
        setBookings(JSON.parse(storedBookings));
      }
    } catch (error) {
      console.error("Failed to load data", error);
    }
  }

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  // --- SETTINGS ---
  const saveSetting = async () => {
    if (!editingSetting?.key) return showMessage("Key không được để trống");
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingSetting),
      });
      if (res.ok) {
        showMessage("Đã lưu cấu hình.");
        setEditingSetting(null);
        loadAllData();
      }
    } catch {
      showMessage("Lỗi khi lưu cấu hình.");
    }
  };

  const deleteSetting = async (id: string) => {
    if (!confirm("Bạn có chắc muốn xóa cấu hình này?")) return;
    try {
      await fetch(`/api/settings/${id}`, { method: "DELETE" });
      showMessage("Đã xóa cấu hình");
      loadAllData();
    } catch {}
  };

  // --- SERVICES ---
  const saveService = async () => {
    try {
      const isEdit = !!editingService?.id;
      const url = isEdit ? `/api/services/${editingService.id}` : "/api/services";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingService),
      });
      
      if (res.ok) {
        showMessage(isEdit ? "Đã cập nhật dịch vụ" : "Đã thêm dịch vụ mới");
        setEditingService(null);
        loadAllData();
      }
    } catch {
      showMessage("Lỗi khi lưu dịch vụ.");
    }
  };

  const deleteService = async (id: string) => {
    if (!confirm("Bạn có chắc muốn xóa dịch vụ này?")) return;
    try {
      await fetch(`/api/services/${id}`, { method: "DELETE" });
      showMessage("Đã xóa dịch vụ");
      loadAllData();
    } catch {}
  };

  // --- PORTFOLIO ---
  const savePortfolio = async () => {
    try {
      const isEdit = !!editingPortfolio?.id;
      const url = isEdit ? `/api/portfolio/${editingPortfolio.id}` : "/api/portfolio";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingPortfolio),
      });
      
      if (res.ok) {
        showMessage(isEdit ? "Đã cập nhật tác phẩm" : "Đã thêm tác phẩm mới");
        setEditingPortfolio(null);
        loadAllData();
      }
    } catch {
      showMessage("Lỗi khi lưu tác phẩm.");
    }
  };

  const deletePortfolio = async (id: string) => {
    if (!confirm("Bạn có chắc muốn xóa tác phẩm này?")) return;
    try {
      await fetch(`/api/portfolio/${id}`, { method: "DELETE" });
      showMessage("Đã xóa tác phẩm");
      loadAllData();
    } catch {}
  };

  const removeBooking = (index: number) => {
    const next = bookings.filter((_, itemIndex) => itemIndex !== index);
    setBookings(next);
    window.localStorage.setItem("lingchan_bookings", JSON.stringify(next));
    showMessage("Đã xoá một yêu cầu đặt lịch.");
  };

  const navItems = [
    { id: "bookings", label: "Lịch hẹn" },
    { id: "services", label: "Dịch vụ" },
    { id: "portfolio", label: "Tác phẩm" },
    { id: "settings", label: "Cấu hình Web" },
  ];

  return (
    <main className="min-h-screen bg-transparent px-6 py-10 text-[var(--foreground)] sm:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        
        {/* HEADER */}
        <div className="glass-panel flex flex-col justify-between gap-4 p-6 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Bảng Quản Trị (CMS)</p>
            <h1 className="mt-2 text-4xl font-serif text-[var(--brand-dark)]">LingChan Beauty Admin</h1>
          </div>
          {message && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-full border border-emerald-500/30 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm">
              {message}
            </motion.div>
          )}
        </div>

        {/* TABS */}
        <div className="flex flex-wrap gap-2">
          {navItems.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                activeTab === tab.id 
                ? "glass-button-dark text-white"
                : "glass-button-light text-[var(--brand-dark)] hover:bg-white/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          
          {/* TAB: LỊCH HẸN */}
          {activeTab === "bookings" && (
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="mb-6 text-2xl font-serif text-[var(--brand-dark)]">Danh sách đặt lịch gần đây</h2>
              {bookings.length === 0 ? (
                <div className="glass-card border-dashed p-12 text-center text-[var(--muted)]">
                  Chưa có yêu cầu đặt lịch nào.
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {bookings.map((item, index) => (
                    <div key={index} className="glass-card p-6">
                      <div className="mb-4 flex items-start justify-between border-b border-white/45 pb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-[var(--brand-dark)]">{item.name}</h3>
                          <p className="text-sm text-[var(--brand-red)] font-medium">{item.serviceName || item.service}</p>
                        </div>
                        <button onClick={() => removeBooking(index)} className="text-xs text-red-500 hover:text-red-700 bg-red-50 px-3 py-1 rounded-full">Xoá</button>
                      </div>
                      <div className="space-y-2 text-sm text-[var(--muted)]">
                        <p><strong>Ngày:</strong> {item.date}</p>
                        <p><strong>SĐT:</strong> {item.phone}</p>
                        <p><strong>CCCD:</strong> {item.cccd}</p>
                        <p><strong>Ảnh XM:</strong> {item.facePhotoName || "Không có"}</p>
                        {item.notes && <p className="mt-2 border-t border-white/45 pt-2 italic">{item.notes}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.section>
          )}

          {/* TAB: CẤU HÌNH WEB */}
          {activeTab === "settings" && (
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif text-[var(--brand-dark)]">Quản lý cấu hình (Key-Value)</h2>
                <button 
                  onClick={() => setEditingSetting({ key: "", value: "", description: "" })}
                  className="glass-button-soft rounded-full px-5 py-2 text-sm font-semibold transition hover:bg-white"
                >
                  + Thêm cấu hình mới
                </button>
              </div>

              {editingSetting && (
                <div className="glass-panel mb-8 p-6">
                  <h3 className="mb-4 text-lg font-semibold text-[var(--brand-dark)]">{editingSetting.id ? "Sửa cấu hình" : "Thêm cấu hình mới"}</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-1 text-sm"><span className="font-semibold">Key (Khóa)</span>
                      <input 
                        value={editingSetting.key} 
                        onChange={e => setEditingSetting({...editingSetting, key: e.target.value})} 
                        disabled={!!editingSetting.id} // Không cho sửa key nếu là update
                        className="glass-input p-2" 
                        placeholder="VD: contact_email, hero_title" 
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-sm"><span className="font-semibold">Giá trị (Value)</span>
                      <input value={editingSetting.value || ""} onChange={e => setEditingSetting({...editingSetting, value: e.target.value})} className="glass-input p-2" />
                    </label>
                    <label className="md:col-span-2 flex flex-col gap-1 text-sm"><span className="font-semibold">Ghi chú</span>
                      <textarea value={editingSetting.description || ""} onChange={e => setEditingSetting({...editingSetting, description: e.target.value})} className="glass-input p-2" rows={2} />
                    </label>
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button onClick={saveSetting} className="glass-button-dark rounded-full px-4 py-2 font-semibold">Lưu lại</button>
                    <button onClick={() => setEditingSetting(null)} className="glass-button-light rounded-full px-4 py-2 font-semibold">Hủy</button>
                  </div>
                </div>
              )}

              <div className="glass-card overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/50 bg-white/35">
                    <tr>
                      <th className="p-4 font-semibold text-[var(--brand-dark)]">Key</th>
                      <th className="p-4 font-semibold text-[var(--brand-dark)]">Value</th>
                      <th className="p-4 font-semibold text-[var(--brand-dark)]">Ghi chú</th>
                      <th className="p-4 text-right font-semibold text-[var(--brand-dark)]">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/45">
                    {settings.length === 0 ? (
                      <tr><td colSpan={4} className="p-8 text-center text-[var(--muted)]">Chưa có cấu hình nào.</td></tr>
                    ) : (
                      settings.map(s => (
                        <tr key={s.id} className="hover:bg-white/35">
                          <td className="p-4 font-mono text-[var(--brand-dark)]">{s.key}</td>
                          <td className="p-4 font-medium">{s.value}</td>
                          <td className="p-4 text-[var(--muted)]">{s.description || "-"}</td>
                          <td className="p-4 text-right">
                            <button onClick={() => setEditingSetting(s)} className="mr-3 text-blue-600 hover:underline">Sửa</button>
                            <button onClick={() => deleteSetting(s.id)} className="text-red-600 hover:underline">Xóa</button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </motion.section>
          )}

          {/* TAB: DỊCH VỤ */}
          {activeTab === "services" && (
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif text-[var(--brand-dark)]">Quản lý Dịch vụ</h2>
                <button 
                  onClick={() => setEditingService({ name: "", description: "", price: 0, durationMinutes: 60, category: "", imageUrl: "" })}
                  className="glass-button-soft rounded-full px-5 py-2 text-sm font-semibold transition hover:bg-white"
                >
                  + Thêm dịch vụ mới
                </button>
              </div>

              {editingService && (
                <div className="glass-panel mb-8 p-6">
                  <h3 className="mb-4 text-lg font-semibold text-[var(--brand-dark)]">{editingService.id ? "Sửa dịch vụ" : "Thêm dịch vụ"}</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-1 text-sm"><span className="font-semibold">Tên dịch vụ</span>
                      <input value={editingService.name} onChange={e => setEditingService({...editingService, name: e.target.value})} className="glass-input p-2" />
                    </label>
                    <label className="flex flex-col gap-1 text-sm"><span className="font-semibold">Danh mục</span>
                      <input value={editingService.category || ""} onChange={e => setEditingService({...editingService, category: e.target.value})} className="glass-input p-2" placeholder="VD: Phun xăm, Chăm sóc da" />
                    </label>
                    <label className="flex flex-col gap-1 text-sm"><span className="font-semibold">Giá (VNĐ)</span>
                      <input type="number" value={editingService.price} onChange={e => setEditingService({...editingService, price: Number(e.target.value)})} className="glass-input p-2" />
                    </label>
                    <label className="flex flex-col gap-1 text-sm"><span className="font-semibold">Thời gian (Phút)</span>
                      <input type="number" value={editingService.durationMinutes} onChange={e => setEditingService({...editingService, durationMinutes: Number(e.target.value)})} className="glass-input p-2" />
                    </label>
                    <label className="md:col-span-2 flex flex-col gap-1 text-sm"><span className="font-semibold">Link Ảnh URL</span>
                      <input value={editingService.imageUrl || ""} onChange={e => setEditingService({...editingService, imageUrl: e.target.value})} className="glass-input p-2" placeholder="/service_lips.png hoặc https://..." />
                    </label>
                    <label className="md:col-span-2 flex flex-col gap-1 text-sm"><span className="font-semibold">Mô tả</span>
                      <textarea value={editingService.description || ""} onChange={e => setEditingService({...editingService, description: e.target.value})} className="glass-input p-2" rows={2} />
                    </label>
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button onClick={saveService} className="glass-button-dark rounded-full px-4 py-2 font-semibold">Lưu lại</button>
                    <button onClick={() => setEditingService(null)} className="glass-button-light rounded-full px-4 py-2 font-semibold">Hủy</button>
                  </div>
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {services.map(s => (
                  <div key={s.id} className="glass-card flex flex-col justify-between p-5">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-lg font-semibold text-[var(--brand-dark)]">{s.name}</h3>
                        <span className="text-xs bg-[var(--brand-blush)] text-[var(--brand-dark)] px-2 py-1 rounded-full">{s.category}</span>
                      </div>
                      <p className="text-sm text-[var(--muted)] mt-2 line-clamp-2">{s.description}</p>
                      <p className="text-sm font-medium mt-2">{s.price.toLocaleString()} VNĐ • {s.durationMinutes} phút</p>
                    </div>
                    <div className="mt-4 flex gap-2 border-t pt-3 border-white/45">
                      <button onClick={() => setEditingService(s)} className="text-sm text-blue-600 hover:text-blue-800 font-semibold">Sửa</button>
                      <button onClick={() => deleteService(s.id)} className="text-sm text-red-600 hover:text-red-800 font-semibold">Xóa</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* TAB: TÁC PHẨM PORTFOLIO */}
          {activeTab === "portfolio" && (
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif text-[var(--brand-dark)]">Quản lý Portfolio</h2>
                <button 
                  onClick={() => setEditingPortfolio({ title: "", description: "", afterImageUrl: "" })}
                  className="glass-button-soft rounded-full px-5 py-2 text-sm font-semibold transition hover:bg-white"
                >
                  + Thêm tác phẩm
                </button>
              </div>

              {editingPortfolio && (
                <div className="glass-panel mb-8 p-6">
                  <h3 className="mb-4 text-lg font-semibold text-[var(--brand-dark)]">{editingPortfolio.id ? "Sửa tác phẩm" : "Thêm tác phẩm"}</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-1 text-sm"><span className="font-semibold">Tiêu đề</span>
                      <input value={editingPortfolio.title} onChange={e => setEditingPortfolio({...editingPortfolio, title: e.target.value})} className="glass-input p-2" />
                    </label>
                    <label className="flex flex-col gap-1 text-sm"><span className="font-semibold">Link Ảnh URL</span>
                      <input value={editingPortfolio.afterImageUrl || ""} onChange={e => setEditingPortfolio({...editingPortfolio, afterImageUrl: e.target.value})} className="glass-input p-2" placeholder="VD: /hero_banner.png hoặc https://..." />
                    </label>
                    <label className="md:col-span-2 flex flex-col gap-1 text-sm"><span className="font-semibold">Mô tả</span>
                      <textarea value={editingPortfolio.description || ""} onChange={e => setEditingPortfolio({...editingPortfolio, description: e.target.value})} className="glass-input p-2" rows={2} />
                    </label>
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button onClick={savePortfolio} className="glass-button-dark rounded-full px-4 py-2 font-semibold">Lưu lại</button>
                    <button onClick={() => setEditingPortfolio(null)} className="glass-button-light rounded-full px-4 py-2 font-semibold">Hủy</button>
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {portfolios.map(p => (
                  <div key={p.id} className="glass-card group relative aspect-square overflow-hidden">
                    {p.afterImageUrl && <img src={p.afterImageUrl} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                      <h3 className="text-white font-medium">{p.title}</h3>
                      <div className="mt-2 flex gap-2">
                        <button onClick={() => setEditingPortfolio(p)} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--brand-dark)]">Sửa</button>
                        <button onClick={() => deletePortfolio(p.id)} className="rounded-full bg-[var(--brand-red)] px-3 py-1 text-xs font-semibold text-white">Xóa</button>
                      </div>
                    </div>
                  </div>
                ))}
                {portfolios.length === 0 && <p className="text-[var(--muted)]">Chưa có tác phẩm nào.</p>}
              </div>
            </motion.section>
          )}

        </div>
      </div>
    </main>
  );
}
