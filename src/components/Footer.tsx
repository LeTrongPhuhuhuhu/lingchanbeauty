import Link from "next/link";

const quickLinks = [
  { label: "Trang chủ", href: "/" },
  { label: "Dịch vụ", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Đặt lịch", href: "/book" },
];

const accountLinks = [
  { label: "Đăng nhập", href: "/login" },
  { label: "Đăng ký", href: "/register" },
  { label: "Tài khoản", href: "/account" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/45 bg-white/28 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl text-[var(--brand-dark)]">LingChan Beauty</h3>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--muted)]">
              Không gian spa và thẩm mỹ tinh tế, tập trung vào vẻ đẹp tự nhiên, sự riêng tư và cảm giác thư giãn trong từng lịch hẹn.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {["FB", "IG", "Zalo"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="glass-button-light inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-xs font-bold text-[var(--brand-dark)] transition hover:bg-white/60"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-dark)]">Liên kết</h4>
            <ul className="space-y-2">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-sky)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-dark)]">Tài khoản</h4>
            <ul className="space-y-2">
              {accountLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-sky)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/45 pt-6 text-center">
          <p className="text-xs text-[var(--muted)]">© 2026 LingChan Beauty. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}
