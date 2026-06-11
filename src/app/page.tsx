import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { BeautyIcon, BrushIcon, ShieldIcon, SparklesIcon } from "@/components/Icons";
import BookingModalButton from "@/components/BookingModalButton";
import ScrollReveal from "@/components/ScrollReveal";
import { prisma } from "@/lib/prisma";

export const revalidate = 60; // Revalidate every minute

export default async function Home() {
  const dbSettings = await prisma.businessSetting.findMany();
  const settings: Record<string, string> = {};
  dbSettings.forEach((s) => {
    settings[s.key] = s.value || "";
  });

  const title = (settings["title"] || "").replace(/\s+/g, " ").trim() || "LingChan Beauty Studio";
  const heroTagline = (settings["heroTagline"] || "").replace(/\s+/g, " ").trim() || "Nét Đẹp Vượt Thời Gian";
  const heroDesc =
    (settings["heroDesc"] || "").replace(/\s+/g, " ").trim() ||
    "Không gian spa và thẩm mỹ tinh tế, tập trung vào đường nét tự nhiên, làn da khỏe và trải nghiệm riêng tư cho từng khách hàng.";
  const phone = (settings["phone"] || "").replace(/\s+/g, " ").trim() || "0823 556 788";
  const address = (settings["address"] || "").replace(/\s+/g, " ").trim() || "LingChan Beauty";

  const dbServices = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "asc" },
    take: 4,
  });

  const icons = [<BeautyIcon key="1" />, <SparklesIcon key="2" />, <ShieldIcon key="3" />, <BrushIcon key="4" />];

  const services = dbServices.map((s, idx) => ({
    id: s.id,
    title: s.name,
    description: s.description || "",
    accent: s.category || "Dịch vụ",
    icon: icons[idx % icons.length],
  }));

  const dbPortfolio = await prisma.portfolioItem.findMany({
    orderBy: { createdAt: "desc" },
    take: 4,
  });

  return (
    <main className="min-h-screen overflow-hidden bg-transparent text-[var(--foreground)]">
      <section className="px-4 pb-10 pt-6 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="glass-frame relative overflow-hidden rounded-[2rem] p-4 sm:p-6 lg:p-8">
            <img
              src="/hero_palette_minimal.png"
              alt="LingChan Beauty spa background"
              className="absolute inset-0 h-full w-full scale-105 object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,41,98,0.58)_0%,rgba(0,98,184,0.26)_44%,rgba(255,218,230,0.1)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(0,41,98,0.06)_48%,rgba(0,41,98,0.46)_100%)]" />

            <div className="relative z-10 flex min-h-[560px] min-w-0 flex-col sm:min-h-[580px] lg:min-h-[610px]">
              <div className="grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto]">
                <div
                  className="glass-chip flex h-10 w-10 items-center justify-center bg-white/14 text-white shadow-lg shadow-[var(--brand-dark)]/10"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90 shadow-[7px_0_0_rgba(255,255,255,0.72),14px_0_0_rgba(255,255,255,0.48)]" />
                </div>

                <Link href="/" className="min-w-0 justify-self-center text-center text-white">
                  <span className="block truncate font-serif text-lg uppercase tracking-[0.28em] drop-shadow-md sm:text-2xl sm:tracking-[0.42em]">LingChan</span>
                  <span className="block truncate text-[0.62rem] uppercase tracking-[0.28em] text-white/70 sm:tracking-[0.42em]">Beauty Studio</span>
                </Link>

                <Link
                  href="/services"
                  className="glass-chip hidden justify-self-end bg-white/16 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white/28 sm:inline-flex sm:px-5"
                >
                  Dịch vụ
                </Link>
                <div className="h-10 w-10 sm:hidden" aria-hidden="true" />
              </div>

              <div className="flex w-full min-w-0 flex-1 flex-col items-center justify-center px-2 py-14 text-center sm:px-8">
                <span className="glass-chip bg-white/14 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-gold-light)] shadow-lg shadow-[var(--brand-dark)]/10 sm:tracking-[0.34em]">
                  {title}
                </span>

                <h1 className="mt-8 w-full max-w-[16.5rem] whitespace-normal break-words font-serif text-3xl leading-tight text-white drop-shadow-2xl sm:max-w-4xl sm:text-6xl sm:leading-[1.04] lg:text-7xl">
                  {heroTagline}
                </h1>

                <p className="mt-6 w-full max-w-[17.5rem] text-base leading-7 text-white/88 drop-shadow-md sm:max-w-2xl sm:text-lg">{heroDesc}</p>

                <div className="mt-9 flex w-full max-w-[18rem] flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
                  <BookingModalButton className="glass-button-soft inline-flex w-full items-center justify-center rounded-full px-8 py-3 text-sm font-bold uppercase tracking-[0.14em] transition hover:-translate-y-0.5 hover:bg-white sm:w-auto">
                    Đặt lịch ngay
                  </BookingModalButton>
                  <Link
                    href="/portfolio"
                    className="glass-chip inline-flex w-full items-center justify-center bg-white/14 px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:-translate-y-0.5 hover:bg-white/24 sm:w-auto"
                  >
                    Xem kết quả
                  </Link>
                </div>
              </div>

              <div className="glass-chip mx-auto grid w-full max-w-[18rem] min-w-0 gap-2 rounded-[1.5rem] bg-white/14 p-2 text-xs text-white/86 shadow-lg shadow-[var(--brand-dark)]/10 sm:max-w-none sm:grid-cols-2 sm:rounded-full lg:grid-cols-4">
                <div className="truncate rounded-full bg-white/12 px-4 py-3 text-center">{phone}</div>
                <div className="truncate rounded-full bg-white/12 px-4 py-3 text-center">{address}</div>
                <Link href="/book" className="truncate rounded-full bg-white/12 px-4 py-3 text-center transition hover:bg-white/24">
                  Đặt lịch tư vấn
                </Link>
                <Link href="/services" className="truncate rounded-full bg-white/12 px-4 py-3 text-center transition hover:bg-white/24">
                  Spa và thẩm mỹ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="section-kicker">About Us</p>
            <h2 className="mx-auto mt-3 max-w-[18rem] font-serif text-3xl leading-tight text-[var(--brand-dark)] sm:max-w-none sm:text-4xl">Đẹp tinh tế, chăm sóc vừa đủ</h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="grid overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,rgba(0,98,184,0.72),rgba(185,169,233,0.52))] p-4 text-white shadow-2xl shadow-[var(--brand-dark)]/12 sm:grid-cols-[0.92fr_1fr] sm:p-6">
              <img
                src="/service_skincare.png"
                alt="Không gian chăm sóc da LingChan"
                className="h-64 w-full rounded-[1.25rem] object-cover sm:h-full"
              />
              <div className="flex flex-col justify-center p-4 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold-light)]">LingChan Method</p>
                <h3 className="mt-4 font-serif text-3xl leading-tight">Liệu trình rõ ràng, nhẹ nhàng và có gu</h3>
                <p className="mt-4 text-sm leading-6 text-white/82">
                  Mỗi dịch vụ được thiết kế để giữ vẻ tự nhiên, ưu tiên độ hài hòa của gương mặt và cảm giác thư giãn trong suốt buổi chăm sóc.
                </p>
              </div>
            </div>

            <div className="glass-panel flex h-full flex-col items-center justify-center p-8 text-center">
              <p className="max-w-xs text-sm font-semibold leading-6 text-[var(--foreground)]">
                Xem nhanh các dịch vụ spa, phun xăm, chăm sóc da và thẩm mỹ đang được khách hàng chọn nhiều.
              </p>
              <Link
                href="/services"
                className="glass-button-dark mt-6 inline-flex rounded-full px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Xem dịch vụ
              </Link>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="glass-card flex h-full flex-col justify-center p-8 text-center">
              <p className="text-sm font-semibold text-[var(--brand-dark)]">Ưu tiên tư vấn đúng nhu cầu, không làm quá tay.</p>
              <BookingModalButton className="glass-button-light mt-6 inline-flex justify-center rounded-full px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-white/50">
                Giữ lịch tư vấn
              </BookingModalButton>
            </div>

            <div className="grid overflow-hidden rounded-[1.75rem] bg-[var(--brand-dark)] p-4 text-white shadow-2xl shadow-[var(--brand-dark)]/18 sm:grid-cols-[1fr_0.72fr] sm:p-6">
              <div className="flex flex-col justify-center p-4 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold-light)]">Private Beauty Care</p>
                <h3 className="mt-4 font-serif text-3xl leading-tight">Một không gian yên tĩnh cho từng lịch hẹn</h3>
                <p className="mt-4 max-w-xl text-sm leading-6 text-white/78">
                  Từ khâu tư vấn đến chăm sóc sau liệu trình, mọi điểm chạm đều được giữ gọn, sạch và riêng tư.
                </p>
              </div>
              <img
                src="/service_lips.png"
                alt="Dịch vụ làm đẹp môi LingChan"
                className="h-64 w-full rounded-[1.25rem] object-cover sm:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative px-4 py-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="mb-16 text-center">
              <span className="section-kicker">Dịch vụ nổi bật</span>
              <h2 className="mt-4 font-serif text-4xl text-[var(--brand-dark)] md:text-5xl">Spa & thẩm mỹ tinh gọn</h2>
              <div className="mx-auto mt-6 h-[1px] w-24 bg-[var(--brand-sky)]/45" />
            </div>
          </ScrollReveal>

          {services.length === 0 ? (
            <div className="glass-card py-12 text-center text-[var(--muted)]">Chưa có dịch vụ nào được cấu hình.</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, i) => (
                <ScrollReveal key={service.id} delay={0.1 * i}>
                  <ServiceCard {...service} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-white/45 bg-white/20 px-4 py-24 backdrop-blur-xl sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="section-kicker">Portfolio</span>
                <h2 className="mt-4 font-serif text-4xl text-[var(--brand-dark)] md:text-5xl">Không gian & kết quả</h2>
              </div>
              <Link href="/portfolio" className="glass-button-light inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:bg-white/55">
                Xem thêm tác phẩm
              </Link>
            </div>
          </ScrollReveal>

          {dbPortfolio.length === 0 ? (
            <div className="glass-card py-12 text-center text-[var(--muted)]">Chưa có tác phẩm portfolio nào được cấu hình.</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {dbPortfolio.map((item, i) => (
                <ScrollReveal key={item.id} delay={0.1 * i}>
                  <div className="glass-card group relative aspect-[4/5] overflow-hidden">
                    <img
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      src={item.afterImageUrl || "/hero_palette_minimal.png"}
                      alt={item.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-dark)]/90 via-[var(--brand-dark)]/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 w-full translate-y-4 p-8 transition-transform duration-500 group-hover:translate-y-0">
                      <h3 className="font-serif text-xl text-white">{item.title}</h3>
                      <div className="mt-2 h-[2px] w-8 bg-[var(--brand-rose)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
