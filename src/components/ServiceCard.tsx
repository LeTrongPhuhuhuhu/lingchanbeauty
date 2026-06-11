"use client";

import type { ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  accent: string;
  icon: ReactNode;
}

export default function ServiceCard({ id, title, description, accent, icon }: ServiceCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseXPos = event.clientX - rect.left;
    const mouseYPos = event.clientY - rect.top;

    const xPct = (mouseXPos / width - 0.5) * 14;
    const yPct = (mouseYPos / height - 0.5) * -14;

    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <Link href={`/services/${id}`} className="block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-sky)]/45">
      <motion.div
        style={{
          rotateX: mouseY,
          rotateY: mouseX,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card group relative flex h-full flex-col justify-between rounded-2xl p-7 text-left transition-all duration-500 hover:-translate-y-1 hover:border-[var(--brand-sky)]/28 hover:bg-white/56 hover:shadow-2xl"
      >
        <div className="flex-1">
          <div
            style={{ transform: "translateZ(30px)" }}
            className="mb-8 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/65 bg-[linear-gradient(135deg,rgba(255,218,230,0.78),rgba(220,227,236,0.72))] text-xl text-[var(--brand-dark)] shadow-inner shadow-white/60"
          >
            {icon}
          </div>
          <h3
            style={{ transform: "translateZ(20px)" }}
            className="mb-3 text-xl font-semibold text-[var(--brand-dark)] transition-colors group-hover:text-[var(--brand-sky)]"
          >
            {title}
          </h3>
          <p style={{ transform: "translateZ(10px)" }} className="line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
            {description}
          </p>
        </div>

        <div style={{ transform: "translateZ(20px)" }} className="mt-8 flex shrink-0 items-center justify-between">
          <span className="truncate pr-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--brand-sky)]">{accent}</span>
          <span className="inline-flex -translate-x-2 items-center gap-1 whitespace-nowrap text-sm font-medium text-[var(--brand-dark)] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
            Xem chi tiết
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
