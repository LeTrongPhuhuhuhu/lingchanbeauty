"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name || !phone || !email) {
      setMessage("Vui lòng nhập đầy đủ họ tên, điện thoại và email.");
      return;
    }

    const account = { name, phone, email, registeredAt: new Date().toISOString() };
    const stored = window.localStorage.getItem("lingchan_customers");
    const customers = stored ? JSON.parse(stored) : [];
    window.localStorage.setItem("lingchan_customers", JSON.stringify([account, ...customers]));
    window.localStorage.setItem("lingchan_current_user", JSON.stringify(account));
    setName("");
    setPhone("");
    setEmail("");
    setMessage("Đăng ký thành công. Bạn đã được đăng nhập tự động.");
  };

  return (
    <main className="min-h-screen bg-transparent px-4 py-16 text-[var(--foreground)] sm:px-6 lg:px-10">
      <div className="glass-panel mx-auto max-w-3xl space-y-8 rounded-3xl p-8">
        <div className="space-y-3 text-center">
          <p className="section-kicker">Đăng ký khách hàng</p>
          <h1 className="font-serif text-4xl text-[var(--brand-dark)]">Tạo tài khoản LingChan Beauty</h1>
          <p className="mx-auto max-w-2xl text-base leading-7 text-[var(--muted)]">
            Đăng ký để đặt lịch nhanh hơn, lưu thông tin liên hệ và nhận cập nhật lịch trình dịch vụ.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--brand-dark)]">
            Họ và tên
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="glass-input rounded-2xl p-4 outline-none transition"
              placeholder="Nguyễn Thị A"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--brand-dark)]">
            Số điện thoại
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="glass-input rounded-2xl p-4 outline-none transition"
              placeholder="0909 123 456"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--brand-dark)]">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="glass-input rounded-2xl p-4 outline-none transition"
              placeholder="email@domain.com"
            />
          </label>
          <button className="glass-button-dark rounded-full px-6 py-4 font-semibold transition hover:brightness-110">Đăng ký ngay</button>
        </form>

        {message ? <div className="rounded-2xl border border-[var(--brand-sky)]/20 bg-[var(--brand-sky)]/10 p-4 text-sm text-[var(--brand-dark)]">{message}</div> : null}
      </div>
    </main>
  );
}
