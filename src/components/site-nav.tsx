"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { whenIntroDone } from "@/lib/intro";

const links = [
  { href: "/#estudio", label: "Estúdio" },
  { href: "/#artistas", label: "Artistas" },
  { href: "/projetos", label: "Trabalhos" },
  { href: "/#orcamento", label: "Orçamento" },
];

// horas do dia: cada seção da home é um ponto no relógio de sol do menu
const hours = [
  { id: "estudio", label: "estúdio" },
  { id: "artistas", label: "artistas" },
  { id: "trabalhos", label: "trabalhos" },
  { id: "cuidados", label: "cuidados" },
  { id: "duvidas", label: "dúvidas" },
  { id: "orcamento", label: "orçamento" },
];

function SunMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} aria-hidden>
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
  const lenis = useLenis();
  const [ticks, setTicks] = useState<{ id: string; label: string; at: number }[]>([]);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.set(root.current, { yPercent: -100, opacity: 0 });
      const stopIntro = whenIntroDone(() => {
        gsap.to(root.current, { yPercent: 0, opacity: 1, duration: reduce ? 0 : 0.8, ease: "expo.out", delay: home && !reduce ? 1.9 : 0.1 });
      });

      // some ao descer (deixando só o relógio de sol), volta ao subir
      const showY = gsap.quickTo("[data-nav-row]", "y", { duration: 0.35, ease: "power3.out" });
      const dial = root.current?.querySelector<HTMLElement>("[data-dial]");
      const sunX = dial ? gsap.quickTo("[data-dial-sun]", "x", { duration: 0.3, ease: "power3.out" }) : null;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          root.current?.toggleAttribute("data-solid", self.scroll() > 60);
          if (!reduce) showY(self.direction === 1 && self.scroll() > 200 ? -64 : 0);
          sunX?.(self.progress * (dial?.offsetWidth ?? 0));
        },
      });

      // posição de cada "hora" no traço, recalculada quando o layout muda (pins, imagens)
      const measure = () => {
        const max = ScrollTrigger.maxScroll(window) || 1;
        setTicks(
          hours
            .map((h) => {
              const el = document.getElementById(h.id);
              return el ? { ...h, at: Math.min(1, Math.max(0, (el.getBoundingClientRect().top + window.scrollY) / max)) } : null;
            })
            .filter(Boolean) as { id: string; label: string; at: number }[],
        );
      };
      if (home) {
        ScrollTrigger.addEventListener("refresh", measure);
        measure();
      }
      return () => {
        stopIntro();
        ScrollTrigger.removeEventListener("refresh", measure);
      };
    },
    { scope: root, dependencies: [home], revertOnUpdate: true },
  );

  return (
    <header ref={root} className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        data-nav-row
        className="pointer-events-auto border-b border-transparent transition-[background-color,border-color] duration-300 [[data-solid]_&]:border-gold/15 [[data-solid]_&]:bg-ink/75 [[data-solid]_&]:backdrop-blur-md"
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
            data-magnetic
            href="/#orcamento"
            className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full border border-gold bg-gold/10 px-4 text-sm text-gold-light transition-[background-color,color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] md:px-5 [@media(hover:hover)]:hover:bg-gold [@media(hover:hover)]:hover:text-ink"
          >
            Agendar sessão
          </Link>
        </nav>

        {/* relógio de sol: um mini sol percorre o traço conforme a rolagem */}
        {home && (
          <div data-dial className="pointer-events-auto relative mx-5 hidden h-5 md:mx-10 md:block" aria-label="Onde você está na página">
            <span className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-gold/10 via-gold/40 to-gold/10" />
            {ticks.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => lenis?.scrollTo(`#${t.id}`, { duration: 1.6 })}
                className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-2"
                style={{ left: `${t.at * 100}%` }}
                aria-label={`Ir para ${t.label}`}
              >
                <span className="block size-1 rounded-full bg-gold/60 transition-transform duration-200 group-hover:scale-150" />
                <span className="pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.25em] text-gold-light opacity-0 transition-opacity duration-200 group-hover:opacity-100">{t.label}</span>
              </button>
            ))}
            <span data-dial-sun className="absolute -left-2 top-0.5 text-gold-light">
              <SunMark className="size-4" />
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
