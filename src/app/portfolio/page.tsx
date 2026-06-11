import { prisma } from "@/lib/prisma";
import ScrollReveal from "@/components/ScrollReveal";
import BookingModalButton from "@/components/BookingModalButton";

export const revalidate = 60; // Revalidate every minute

export default async function PortfolioPage() {
  const dbItems = await prisma.portfolioItem.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-transparent px-4 py-16 text-[var(--foreground)] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-16">
        <ScrollReveal>
          <section className="glass-panel rounded-3xl p-8 text-center md:p-12">
            <div className="mx-auto max-w-3xl">
              <p className="section-kicker">Portfolio</p>
              <h1 className="mt-6 font-serif text-4xl text-[var(--brand-dark)] md:text-5xl lg:text-6xl">Kết quả hoàn mỹ</h1>
              <p className="mt-6 text-base leading-7 text-[var(--muted)] md:text-lg">
                Những hình ảnh ghi lại không gian, tay nghề và kết quả làm đẹp tại LingChan Beauty theo tinh thần nhẹ nhàng, sạch và tự nhiên.
              </p>
            </div>
          </section>
        </ScrollReveal>

        <section>
          {dbItems.length === 0 ? (
            <div className="glass-card rounded-2xl py-12 text-center text-[var(--muted)]">Chưa có tác phẩm nào được cập nhật.</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {dbItems.map((item, i) => (
                <ScrollReveal key={item.id} delay={0.1 * (i % 3)}>
                  <div className="glass-card group relative overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[var(--brand-dark)]/14">
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        src={item.afterImageUrl || "/hero_palette_minimal.png"}
                        alt={item.title}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-dark)]/90 via-[var(--brand-dark)]/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 w-full translate-y-4 p-8 transition-transform duration-500 group-hover:translate-y-0">
                      <h2 className="font-serif text-2xl text-white">{item.title}</h2>
                      {item.description ? (
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/82 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                          {item.description}
                        </p>
                      ) : null}
                      <div className="mt-4 h-[2px] w-12 bg-[var(--brand-rose)]" />
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </section>

        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/35 bg-[var(--brand-dark)] p-8 text-center shadow-2xl shadow-[var(--brand-dark)]/18 backdrop-blur-xl md:p-12 md:text-left">
            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold-light)]">Bạn đã sẵn sàng?</p>
                <p className="mt-3 font-serif text-2xl text-white md:text-3xl">Đặt một lịch tư vấn nhẹ nhàng trước khi bắt đầu.</p>
              </div>
              <BookingModalButton className="glass-button-soft inline-flex shrink-0 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] transition-all hover:-translate-y-0.5 hover:bg-white">
                Đặt lịch ngay
              </BookingModalButton>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
