import type { SVGProps } from "react";

const iconClass = "h-7 w-7 text-[var(--brand-dark)]";

export function SparklesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconClass} {...props}>
      <path d="M12 2l1.5 4.7L18 8l-3.8 2.1L12 15l-1.8-4.8L6 8l4.5-.8L12 2z" />
      <path d="M4 15l3 1.5L9 20l1-3.5L13 15l-3-1.5L9 10l-1 3.5L4 15z" />
    </svg>
  );
}

export function BeautyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconClass} {...props}>
      <path d="M12 3c2.8 0 5 2.2 5 5 0 1.9-.9 3.6-2.3 4.7L12 21l-2.7-8.3C8.9 11.6 8 9.9 8 8c0-2.8 2.2-5 5-5z" />
      <path d="M12 7.5l.01 0" />
    </svg>
  );
}

export function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconClass} {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9.5 11.5l1.75 1.75L15.5 9" />
    </svg>
  );
}

export function BrushIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconClass} {...props}>
      <path d="M19 4a2 2 0 0 0-2-2h-3.5a2 2 0 0 0-2 2v3.5a2 2 0 0 0 2 2H17a2 2 0 0 0 2-2V4z" />
      <path d="M7 11l4.5 4.5-3.5 3.5-4.5-4.5L7 11z" />
      <path d="M7 11l5 5" />
    </svg>
  );
}
