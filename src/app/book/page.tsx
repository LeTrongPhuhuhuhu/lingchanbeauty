import BookingForm from "@/components/BookingForm";
import Link from "next/link";

export default function BookPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 py-16 text-[var(--foreground)] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-10">
        <section className="glass-panel rounded-3xl p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_0.8fr] lg:items-center">
            <div className="space-y-6">
              <p className="section-kicker">Đặt lịch chuyên nghiệp</p>
              <h1 className="font-serif text-4xl leading-tight text-[var(--brand-dark)] sm:text-5xl">Giữ lịch làm đẹp phù hợp với bạn</h1>
              <p className="max-w-2xl text-base leading-7 text-[var(--muted)]">
                Chọn dịch vụ và khung giờ mong muốn. LingChan Beauty sẽ xác nhận yêu cầu và liên hệ lại sớm nhất qua Zalo hoặc email.
              </p>
              <Link href="/" className="glass-button-light inline-flex rounded-full px-7 py-3 text-sm font-semibold transition hover:bg-white/60">
                Quay về trang chủ
              </Link>
            </div>
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <p className="section-kicker">Ưu đãi đặt lịch</p>
              <p className="mt-4 text-2xl font-semibold text-[var(--brand-dark)]">Tư vấn đúng nhu cầu, giữ chỗ nhanh và chăm sóc sau liệu trình.</p>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-[var(--muted)]">
                <li>• Xác thực lịch hẹn gọn qua CCCD và ảnh gương mặt</li>
                <li>• Tư vấn dịch vụ phù hợp với tình trạng hiện tại</li>
                <li>• Nhắc lịch và xác nhận qua Zalo hoặc email</li>
              </ul>
            </div>
          </div>
        </section>

        <BookingForm />
      </div>
    </main>
  );
}
