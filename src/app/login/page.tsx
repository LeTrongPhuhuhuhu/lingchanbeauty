"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");

    const stored = window.localStorage.getItem("lingchan_customers");
    const customers = stored ? (JSON.parse(stored) as Array<{ name: string; phone: string; email: string }>) : [];

    const matched = customers.find(
      (customer) => customer.phone === phone.trim() || customer.email.toLowerCase() === email.toLowerCase().trim()
    );

    if (!matched) {
      setError("Không tìm thấy tài khoản. Vui lòng kiểm tra lại hoặc đăng ký mới.");
      return;
    }

    window.localStorage.setItem("lingchan_current_user", JSON.stringify(matched));
    setMessage("Đăng nhập thành công. Đang chuyển đến hồ sơ...");
    setTimeout(() => {
      router.push("/account");
    }, 700);
  };

  return (
    <main className="min-h-screen bg-transparent px-4 py-16 text-[var(--foreground)] sm:px-6 lg:px-10">
      <div className="glass-panel mx-auto max-w-3xl rounded-3xl p-8 md:p-10">
        <div className="space-y-4 text-center">
          <p className="section-kicker">Đăng nhập khách hàng</p>
          <h1 className="font-serif text-4xl text-[var(--brand-dark)]">Quản lý lịch hẹn của bạn</h1>
          <p className="mx-auto max-w-2xl text-base leading-7 text-[var(--muted)]">Nhập số điện thoại hoặc email đã đăng ký để tiếp tục.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-5">
          <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--brand-dark)]">
            Số điện thoại
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="0909 123 456"
              className="glass-input rounded-2xl p-4 outline-none transition"
            />
          </label>
          <span className="text-center text-sm text-[var(--muted)]">Hoặc</span>
          <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--brand-dark)]">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="email@domain.com"
              className="glass-input rounded-2xl p-4 outline-none transition"
            />
          </label>

          {error ? <div className="rounded-2xl border border-[var(--brand-red)]/20 bg-[var(--brand-red)]/10 p-4 text-sm text-[var(--brand-red)]">{error}</div> : null}
          {message ? <div className="rounded-2xl border border-[var(--brand-sky)]/20 bg-[var(--brand-sky)]/10 p-4 text-sm text-[var(--brand-dark)]">{message}</div> : null}

          <button className="glass-button-dark rounded-full px-6 py-4 font-semibold transition hover:brightness-110">Đăng nhập</button>
        </form>
      </div>
    </main>
  );
}
