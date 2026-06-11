"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type User = {
  name: string;
  phone: string;
  email: string;
};

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let isActive = true;

    queueMicrotask(() => {
      if (!isActive) return;

      const storedUser = window.localStorage.getItem("lingchan_current_user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    });

    return () => {
      isActive = false;
    };
  }, []);

  if (!user) {
    return (
      <main className="min-h-screen bg-transparent px-4 py-16 text-[var(--foreground)] sm:px-6 lg:px-10">
        <div className="glass-panel mx-auto max-w-3xl rounded-3xl p-8 text-center md:p-10">
          <p className="section-kicker">Hồ sơ khách hàng</p>
          <h1 className="mt-4 font-serif text-4xl text-[var(--brand-dark)]">Bạn chưa đăng nhập</h1>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">Vui lòng đăng nhập để quản lý hồ sơ và đặt lịch nhanh hơn.</p>
          <Link href="/login" className="glass-button-dark mt-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold transition hover:brightness-110">
            Đi đến đăng nhập
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-transparent px-4 py-16 text-[var(--foreground)] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-4">
          <p className="section-kicker">Hồ sơ và cài đặt</p>
          <h1 className="font-serif text-4xl text-[var(--brand-dark)]">Xin chào, {user.name}</h1>
          <p className="max-w-3xl text-base leading-7 text-[var(--muted)]">
            Quản lý thông tin tài khoản, xem lịch sử đặt lịch và cập nhật cài đặt riêng tư.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="glass-card rounded-2xl p-6">
            <p className="text-sm text-[var(--muted)]">Họ và tên</p>
            <p className="mt-2 text-xl font-semibold text-[var(--brand-dark)]">{user.name}</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <p className="text-sm text-[var(--muted)]">Số điện thoại</p>
            <p className="mt-2 text-xl font-semibold text-[var(--brand-dark)]">{user.phone}</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <p className="text-sm text-[var(--muted)]">Email</p>
            <p className="mt-2 text-xl font-semibold text-[var(--brand-dark)]">{user.email}</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <p className="text-sm text-[var(--muted)]">Quyền lợi</p>
            <p className="mt-2 text-xl font-semibold text-[var(--brand-dark)]">Ưu tiên đặt lịch & nhắc lịch chăm sóc</p>
          </div>
        </div>

        <div className="glass-card flex flex-col gap-4 rounded-3xl p-6">
          <h2 className="text-lg font-semibold text-[var(--brand-dark)]">Cài đặt tài khoản</h2>
          <p className="text-sm leading-7 text-[var(--muted)]">
            Hiện tại tài khoản lưu trên trình duyệt. LingChan Beauty sẽ sớm hỗ trợ đồng bộ qua Zalo hoặc email.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/book" className="glass-button-dark inline-flex rounded-full px-5 py-3 text-sm font-semibold transition hover:brightness-110">
              Đặt lịch mới
            </Link>
            <Link href="/" className="glass-button-light inline-flex rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-white/60">
              Về trang chủ
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
