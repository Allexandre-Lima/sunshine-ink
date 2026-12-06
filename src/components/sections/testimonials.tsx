"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site, testimonials } from "@/content/site";

export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-t-card]", {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: { each: 0.09 },
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });
      });
      // cartões inclinam em 3D na direção do ponteiro, com um brilho dourado que o segue
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const offs: (() => void)[] = [];
        gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((card) => {
          const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
          const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
          const glow = card.querySelector<HTMLElement>("[data-tilt-glow]")!;
          const move = (e: PointerEvent) => {
            const b = card.getBoundingClientRect();
            const px = (e.clientX - b.left) / b.width;
            const py = (e.clientY - b.top) / b.height;
            rx((0.5 - py) * 10);
            ry((px - 0.5) * 12);
            glow.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(243,220,154,0.28), transparent 55%)`;
            gsap.to(glow, { opacity: 1, duration: 0.2, overwrite: "auto" });
          };
          const leave = () => {
            rx(0);
            ry(0);
            gsap.to(glow, { opacity: 0, duration: 0.4, overwrite: "auto" });
          };
          card.addEventListener("pointermove", move);
          card.addEventListener("pointerleave", leave);
          offs.push(() => {
            card.removeEventListener("pointermove", move);
            card.removeEventListener("pointerleave", leave);
          });
        });
        return () => offs.forEach((f) => f());
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-chapter="dark" className="px-5 py-24 md:px-10 lg:py-32" aria-labelledby="dep-titulo">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="dep-titulo" className="font-display text-[clamp(2rem,4.4vw,4.5rem)] font-light leading-[0.95] tracking-tight">
            Quem tatuou
            <br />
            conta melhor
          </h2>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="link text-sm text-bone/70">
            mais depoimentos nos destaques do Instagram ↗
          </a>
        </div>
        <ul className="mt-12 mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.href} data-t-card className="[perspective:900px]">
              <a href={t.href} target="_blank" rel="noreferrer" data-cursor="ver" className="group block">
                <div data-tilt className="relative aspect-[9/14] overflow-hidden rounded-sm bg-ink-2 [transform-style:preserve-3d]">
                  <Image src={t.image} alt={t.alt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover transition-transform duration-500 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.03]" />
                  <span data-tilt-glow aria-hidden className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-screen" />
                  <span className="absolute bottom-4 left-4 z-20 rounded-full bg-gold px-3 py-1 text-xs text-ink">assistir no Instagram ↗</span>
                </div>
                <p className="mt-4 font-serif text-xl italic leading-snug">“{t.title}”</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
