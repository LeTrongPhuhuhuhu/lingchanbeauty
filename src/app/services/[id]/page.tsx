import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingModalButton from "@/components/BookingModalButton";
import ScrollReveal from "@/components/ScrollReveal";

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const service = await prisma.service.findUnique({
    where: { id },
  });

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-transparent px-4 pb-24 pt-16 text-[var(--foreground)] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <div className="mb-8">
            <Link
              href="/services"
              className="glass-button-light inline-flex rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-white/60"
            >
              ← Quay lại dịch vụ
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
          <ScrollReveal delay={0.1}>
            <div className="glass-card relative aspect-[4/5] overflow-hidden rounded-3xl p-2">
              <img src={service.imageUrl || "/hero_palette_minimal.png"} alt={service.name} className="h-full w-full rounded-[1.35rem] object-cover" />
              <div className="glass-chip absolute left-6 top-6 bg-white/62 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-[var(--brand-dark)] shadow-sm">
                {service.category}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="space-y-8">
              <div>
                <p className="section-kicker">Chi tiết dịch vụ</p>
                <h1 className="mt-4 font-serif text-4xl text-[var(--brand-dark)] lg:text-5xl">{service.name}</h1>
                <div className="mt-6 flex flex-wrap gap-4">
                  <div className="glass-card rounded-2xl px-5 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Thời gian</p>
                    <p className="mt-1 text-lg font-semibold text-[var(--brand-dark)]">{service.durationMinutes} phút</p>
                  </div>
                  <div className="glass-card rounded-2xl px-5 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Chi phí</p>
                    <p className="mt-1 text-lg font-semibold text-[var(--brand-sky)]">{service.price.toLocaleString()} VNĐ</p>
                  </div>
                </div>
              </div>

              <div className="h-[1px] w-full bg-white/55" />

              <div>
                <h3 className="mb-3 text-lg font-semibold text-[var(--brand-dark)]">Mô tả</h3>
                <p className="whitespace-pre-line leading-relaxed text-[var(--muted)]">
                  {service.description || "Chưa có mô tả chi tiết cho dịch vụ này."}
                </p>
              </div>

              <div className="pt-4">
                <BookingModalButton
                  defaultService={service.name}
                  className="glass-button-dark inline-flex w-full items-center justify-center rounded-full px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] transition-all hover:brightness-110 hover:shadow-lg"
                >
                  Đặt lịch ngay
                </BookingModalButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
