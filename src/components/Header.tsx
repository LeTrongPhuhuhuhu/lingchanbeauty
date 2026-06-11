"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LogIn, Menu, UserRound, X } from "lucide-react";

type User = {
  name: string;
  phone: string;
  email: string;
};

const menuItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Dịch vụ", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Đặt lịch", href: "/book" },
];

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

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
  }, [pathname]);

  const signOut = () => {
    window.localStorage.removeItem("lingchan_current_user");
    setUser(null);
    setDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6 lg:px-10">
      <div className="glass-card relative mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 sm:px-5">
        <Link href="/" className="flex min-w-0 items-center gap-3 text-[var(--foreground)]" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[var(--brand-dark)] text-sm font-serif text-[var(--brand-gold-light)] shadow-lg shadow-[var(--brand-dark)]/10">
            LC
          </div>
          <div className="hidden min-w-0 flex-col sm:flex">
            <span className="truncate text-sm font-semibold uppercase tracking-[0.28em] text-[var(--brand-dark)]">LingChan</span>
            <span className="text-xs text-[var(--muted)]">Beauty Studio</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-medium text-[var(--muted)] lg:flex">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 transition ${
                  isActive
                    ? "glass-button-dark text-white"
                    : "hover:bg-white/45 hover:text-[var(--brand-dark)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {isMobileMenuOpen ? (
          <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] lg:hidden">
            <div className="glass-panel space-y-4 p-5">
              <nav className="flex flex-col gap-2">
                {menuItems.map((item) => {
                  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-full px-4 py-3 text-sm font-semibold transition ${
                        isActive ? "glass-button-dark text-white" : "text-[var(--muted)] hover:bg-white/55 hover:text-[var(--brand-dark)]"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="border-t border-white/50 pt-4">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-blush)] text-sm font-semibold text-[var(--brand-dark)]">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--foreground)]">{user.name}</p>
                        <p className="text-xs text-[var(--muted)]">Xin chào</p>
                      </div>
                    </div>
                    <Link
                      href="/account"
                      className="block rounded-full bg-white/35 px-4 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-white/60"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Hồ sơ & cài đặt
                    </Link>
                    <button
                      type="button"
                      onClick={signOut}
                      className="glass-button-dark w-full rounded-full px-4 py-3 text-left text-sm font-semibold transition hover:brightness-110"
                    >
                      Đăng xuất
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/login"
                      className="glass-button-light w-full rounded-full px-4 py-3 text-center text-sm font-semibold transition hover:bg-white/60"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Đăng nhập
                    </Link>
                    <Link
                      href="/register"
                      className="glass-button-dark w-full rounded-full px-4 py-3 text-center text-sm font-semibold transition hover:brightness-110"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Đăng ký
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((open) => !open)}
                className="glass-button-light inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition hover:bg-white/60"
              >
                <span>{user.name.split(" ").slice(-1)[0]}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-blush)] text-sm text-[var(--brand-dark)]">
                  <UserRound className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              {dropdownOpen ? (
                <div className="glass-panel absolute right-0 top-full mt-3 w-56 p-3">
                  <p className="text-sm text-[var(--muted)]">Xin chào,</p>
                  <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">{user.name}</p>
                  <div className="mt-4 space-y-2">
                    <Link
                      href="/account"
                      className="block rounded-full bg-white/38 px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:bg-white/65"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Hồ sơ & cài đặt
                    </Link>
                    <button
                      type="button"
                      onClick={signOut}
                      className="glass-button-dark w-full rounded-full px-4 py-2 text-sm font-semibold transition hover:brightness-110"
                    >
                      Đăng xuất
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className="glass-button-light inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:bg-white/60">
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Đăng nhập
              </Link>
              <Link href="/register" className="glass-button-dark rounded-full px-6 py-2.5 text-sm font-medium transition hover:brightness-110">
                Đăng ký
              </Link>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="glass-button-light inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--brand-dark)] transition hover:bg-white/65 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--brand-sky)]/40 lg:hidden"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
