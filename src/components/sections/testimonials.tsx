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
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-chapter="dark" className="px-5 py-24 md:px-10 lg:py-32" aria-labelledby="dep-titulo">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="dep-titulo" className="font-display text-[clamp(2rem,4.4vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
            Quem tatuou
            <br />
            conta melhor
          </h2>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="link text-sm text-bone/70">
            mais depoimentos nos destaques do Instagram ↗
          </a>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.href} data-t-card>
              <a href={t.href} target="_blank" rel="noreferrer" className="group block">
                <div className="relative aspect-[9/14] overflow-hidden rounded-sm bg-ink-2">
                  <Image src={t.image} alt={t.alt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover transition-transform duration-500 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.03]" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-lime px-3 py-1 text-xs text-ink">assistir no Instagram ↗</span>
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
