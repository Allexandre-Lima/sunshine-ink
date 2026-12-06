"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const links = [
  { href: "/#estudio", label: "Estúdio" },
  { href: "/#artistas", label: "Artistas" },
  { href: "/projetos", label: "Trabalhos" },
  { href: "/#orcamento", label: "Orçamento" },
];

// mini sol do logo
function SunMark() {
  return (
    <svg viewBox="-12 -12 24 24" className="size-5" aria-hidden>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const r = i % 2 ? 9 : 11.5;
        return <line key={i} x1={Math.cos(a) * 3.5} y1={Math.sin(a) * 3.5} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke="currentColor" strokeWidth="1" strokeLinecap="round" />;
      })}
    </svg>
  );
}

export function SiteNav() {
  const root = useRef<HTMLElement>(null);
  const home = usePathname() === "/";

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // na home, o menu espera o sol nascer; nas outras páginas entra logo
      gsap.from(root.current, { yPercent: -100, opacity: 0, duration: reduce ? 0 : 0.8, ease: "expo.out", delay: home && !reduce ? 2.1 : 0.1 });
      // some ao descer, volta ao subir (fica sempre à mão sem atrapalhar a leitura)
      const show = gsap.quickTo(root.current, "yPercent", { duration: 0.35, ease: "power3.out" });
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (reduce) return;
          show(self.direction === 1 && self.scroll() > 200 ? -110 : 0);
          root.current?.toggleAttribute("data-solid", self.scroll() > 60);
        },
      });
    },
    { scope: root, dependencies: [home] },
  );

  return (
    <header
      ref={root}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color] duration-300 data-[solid]:border-gold/15 data-[solid]:bg-ink/75 data-[solid]:backdrop-blur-md"
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-5 md:px-10">
        <Link href="/" className="flex items-center gap-2.5 text-gold-light">
          <SunMark />
          <span className="whitespace-nowrap font-display text-base uppercase tracking-[0.16em] text-bone md:text-lg md:tracking-[0.22em]">Sunshine Ink</span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group relative text-sm text-bone/75 transition-colors duration-150 [@media(hover:hover)]:hover:text-bone">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#orcamento"
          className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full border border-gold bg-gold/10 px-4 text-sm md:px-5 text-gold-light transition-[transform,background-color,color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] [@media(hover:hover)]:hover:bg-gold [@media(hover:hover)]:hover:text-ink"
        >
          Agendar sessão
        </Link>
      </nav>
    </header>
  );
}
