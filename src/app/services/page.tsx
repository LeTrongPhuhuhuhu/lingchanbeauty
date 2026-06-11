import ServiceCard from "@/components/ServiceCard";
import { BeautyIcon, BrushIcon, ShieldIcon, SparklesIcon } from "@/components/Icons";
import { prisma } from "@/lib/prisma";
import ScrollReveal from "@/components/ScrollReveal";

export const revalidate = 60; // Revalidate every minute

export default async function ServicesPage() {
  const dbServices = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { category: "asc" },
  });

  const icons = [<BeautyIcon key="1" />, <SparklesIcon key="2" />, <ShieldIcon key="3" />, <BrushIcon key="4" />];

  const services = dbServices.map((s, idx) => ({
    id: s.id,
    title: s.name,
    description: s.description || "",
    accent: s.category || "Dịch vụ",
    icon: icons[idx % icons.length],
  }));

  return (
    <main className="min-h-screen overflow-hidden bg-transparent px-4 py-16 text-[var(--foreground)] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-16">
        <ScrollReveal>
          <section className="glass-panel relative overflow-hidden rounded-3xl p-6 md:p-10">
            <div className="relative z-10 grid gap-10 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
              <div>
                <p className="section-kicker">Dịch vụ</p>
                <h1 className="mt-4 font-serif text-4xl leading-tight text-[var(--brand-dark)] md:text-5xl lg:text-6xl">
                  Spa & thẩm mỹ chuyên sâu
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] md:text-lg">
                  Khám phá các liệu trình làm đẹp được thiết kế gọn, tinh tế và phù hợp với từng nhu cầu: chăm sóc da, phun xăm, môi, filler và tư vấn thẩm mỹ.
                </p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/38 p-2 shadow-xl shadow-[var(--brand-dark)]/10 backdrop-blur-xl">
                <img className="h-80 w-full rounded-[1.35rem] object-cover" src="/hero_palette_minimal.png" alt="Hình ảnh dịch vụ LingChan" />
              </div>
            </div>
          </section>
        </ScrollReveal>

        <section>
          <ScrollReveal>
            <div className="mb-12 text-center">
              <h2 className="font-serif text-3xl text-[var(--brand-dark)]">Danh sách dịch vụ</h2>
              <div className="mx-auto mt-4 h-[1px] w-24 bg-[var(--brand-sky)]/45" />
            </div>
          </ScrollReveal>

          {services.length === 0 ? (
            <div className="glass-card rounded-2xl py-12 text-center text-[var(--muted)]">Chưa có dịch vụ nào được cập nhật.</div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {services.map((service, i) => (
                <ScrollReveal key={service.id} delay={0.1 * (i % 4)}>
                  <ServiceCard {...service} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
