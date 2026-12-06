"use client";
import Link from "next/link";
import { useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { SunshineLogo } from "@/components/sun/sunshine-logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/social-icons";

const socials = [
  { href: "https://www.instagram.com/_sunshineink/", who: "Estúdio", handle: "@_sunshineink", icon: "ig" },
  { href: "https://www.instagram.com/leticiacardoso.tattoo/", who: "Leticia", handle: "@leticiacardoso.tattoo", icon: "ig" },
  { href: `https://wa.me/${site.whatsapp}`, who: "WhatsApp", handle: "(43) 99988-1127", icon: "wa" },
] as const;

const nav = [
  { href: "/#estudio", label: "Estúdio" },
  { href: "/#artistas", label: "Artistas" },
  { href: "/projetos", label: "Trabalhos" },
  { href: "/#cuidados", label: "Cuidados" },
  { href: "/#duvidas", label: "Dúvidas" },
  { href: "/#orcamento", label: "Orçamento" },
];

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // o pôr do sol: raios da logo se desenham e o brilho cresce conforme o fim da página chega
        const rays = gsap.utils.toArray<SVGLineElement>("[data-logo-ray]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", end: "bottom bottom", scrub: 0.8 } });
        tl.fromTo(rays, { strokeDashoffset: (_i, el: SVGLineElement) => Number(el.dataset.len) }, { strokeDashoffset: 0, stagger: { each: 0.015, from: "center" }, ease: "power2.out" }, 0)
          .fromTo("[data-footer-glow]", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, ease: "none" }, 0)
          .fromTo("[data-footer-logo] text", { opacity: 0, y: 20 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.4 }, 0.1)
          .from("[data-footer-col]", { opacity: 0, y: 24, stagger: 0.08, ease: "power3.out", duration: 0.4 }, 0.4);
        // respiração contínua do brilho
        gsap.to("[data-footer-glow]", { "--glow": 1.12, duration: 3.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} data-chapter="dark" className="relative overflow-hidden px-5 pb-10 pt-28 md:px-10">
      <div
        data-footer-glow
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[38%] size-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full [transform:scale(var(--glow,1))]"
        style={{ background: "radial-gradient(circle, rgba(232,196,120,0.22), rgba(201,164,90,0.06) 40%, transparent 65%)" }}
      />

      <div className="relative mx-auto max-w-[1400px]">
        <p className="text-center font-serif text-[clamp(1.5rem,3vw,2.5rem)] italic text-bone/80">transformando histórias em arte na pele</p>
        <div data-footer-logo className="mx-auto mt-6 w-full max-w-[880px]">
          <SunshineLogo className="w-full" />
        </div>

        {/* redes: estúdio e artistas (Luisa entra quando tivermos o @ dela) */}
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {socials.map((sx) => (
            <li key={sx.href} data-footer-col>
              <a
                href={sx.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${sx.who}: ${sx.handle}`}
                className="group flex min-h-12 items-center gap-3 rounded-full border border-gold/30 py-2 pl-2 pr-5 transition-[transform,border-color,background-color] duration-200 ease-[var(--ease-out)] active:scale-[0.97] [@media(hover:hover)]:hover:border-gold [@media(hover:hover)]:hover:bg-gold/10"
              >
                <span className="grid size-9 place-items-center rounded-full bg-gold/15 text-gold-light transition-[transform,background-color,color] duration-300 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:rotate-[-8deg] [@media(hover:hover)]:group-hover:bg-gold [@media(hover:hover)]:group-hover:text-ink">
                  {sx.icon === "ig" ? <InstagramIcon /> : <WhatsAppIcon />}
                </span>
                <span className="text-left leading-tight">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-gold">{sx.who}</span>
                  <span className="block text-sm text-bone/85">{sx.handle}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link
            href="/#orcamento"
            className="inline-flex min-h-12 items-center rounded-full bg-gold px-8 text-sm font-medium text-ink transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
          >
            Agendar sessão
          </Link>
        </div>

        <div className="mt-20 grid gap-10 border-t border-gold/20 pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div data-footer-col>
            <p className="label">estúdio</p>
            <p className="mt-3">{site.studio}</p>
            <p className="text-bone/70">{site.address}</p>
            <p className="text-bone/70">{site.city}</p>
          </div>
          <div data-footer-col>
            <p className="label">navegue</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-bone/75 transition-colors duration-150 [@media(hover:hover)]:hover:text-gold-light">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-footer-col>
            <p className="label">contato</p>
            <a className="mt-3 block text-bone/75 [@media(hover:hover)]:hover:text-gold-light" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp (43) 99988-1127 ↗</a>
            <a className="block text-bone/75 [@media(hover:hover)]:hover:text-gold-light" href="https://www.instagram.com/_sunshineink/" target="_blank" rel="noreferrer">@_sunshineink ↗</a>
            <a className="block text-bone/75 [@media(hover:hover)]:hover:text-gold-light" href={site.instagram} target="_blank" rel="noreferrer">@leticiacardoso.tattoo ↗</a>
          </div>
          <div data-footer-col className="flex flex-col items-start gap-3 lg:items-end">
            <p className="label">de volta ao começo</p>
            <button
              type="button"
              onClick={() => (lenis ? lenis.scrollTo(0, { duration: 2.2 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
              className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-gold/40 px-5 text-sm text-gold-light transition-[transform,border-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] [@media(hover:hover)]:hover:border-gold"
            >
              ver o sol nascer de novo
              <span aria-hidden className="transition-transform duration-300 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:-translate-y-1">↑</span>
            </button>
          </div>
        </div>
        <p className="mt-12 text-xs text-bone/40">© 2026 Sunshine Ink · Londrina, PR</p>
      </div>
    </footer>
  );
}
