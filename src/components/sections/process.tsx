"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { bigTattooFactors } from "@/content/site";

const steps = [
  { t: "Você conta a ideia", d: "Pelo orçamento guiado aqui embaixo: local do corpo, tamanho, estilo e a história por trás." },
  { t: "A gente monta o projeto", d: "O desenho nasce no tablet, sob medida para o seu corpo, e é ajustado com você antes da sessão." },
  { t: "Sessão", d: "Projeto grande pode ser em uma sessão longa ou em várias, conforme tamanho, tempo e local." },
  { t: "Cicatrização", d: "Você sai com as orientações de cuidado, e o retoque é combinado depois." },
];

export function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-step]", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-steps]", start: "top 75%" },
        });
        // linha que se desenha enquanto os passos passam
        gsap.fromTo("[data-steps-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: true } });
        gsap.fromTo("[data-steps-head]", { top: "0%" }, { top: "100%", ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: true } });
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((li) => {
          const lit = (on: boolean) => {
            gsap.to(li.querySelector("[data-marker]"), { backgroundColor: on ? "#c9a45a" : "#0b0b0a", scale: on ? 1.25 : 1, boxShadow: on ? "0 0 18px rgba(232,196,120,0.7)" : "0 0 0 rgba(0,0,0,0)", duration: 0.35, ease: "power3.out" });
            gsap.to(li.querySelector("h3"), { color: on ? "#f3dc9a" : "#ede8df", duration: 0.35 });
          };
          ScrollTrigger.create({ trigger: li, start: "top 60%", onEnter: () => lit(true), onLeaveBack: () => lit(false) });
        });
        gsap.from("[data-factor]", {
          yPercent: 100,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.05,
          scrollTrigger: { trigger: "[data-factors]", start: "top 80%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-chapter="dark" className="px-5 py-24 md:px-10 lg:py-32" aria-labelledby="proc-titulo">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="label">sem mistério</p>
          <h2 id="proc-titulo" className="mt-4 font-display text-[clamp(2rem,4.4vw,4.5rem)] font-light leading-[0.95] tracking-tight">
            Como é
            <br />
            tatuar com a gente
          </h2>
          <div className="relative mt-10 aspect-square max-w-md overflow-hidden rounded-sm bg-ink-2">
            <Image src="/work/rascunho-tablet-limpo.jpg" alt="Projeto de braço sendo desenhado no tablet" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
          </div>
        </div>

        <div>
          <ol data-steps className="relative grid gap-10 pl-8">
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-bone/10" />
            <span data-steps-line aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-gold/40 to-gold-light" />
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px">
              <span data-steps-head className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light shadow-[0_0_24px_6px_rgba(232,196,120,0.55)]" />
            </span>
            {steps.map((s, i) => (
              <li key={s.t} data-step className="relative">
                <span aria-hidden data-marker className="absolute -left-8 top-1.5 z-10 grid size-[15px] place-items-center rounded-full border border-gold bg-ink">
                  <span className="size-[5px] rounded-full bg-gold" />
                </span>
                <p className="label">passo {i + 1}</p>
                <h3 className="mt-1 font-display text-2xl font-light tracking-tight">{s.t}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-bone/75">{s.d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 rounded-sm border border-gold/20 bg-ink-2 p-7 text-bone md:p-9">
            <p className="font-serif text-2xl italic leading-snug">antes de fechar uma tattoo grande, olha só:</p>
            <ul data-factors className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {bigTattooFactors.map((f) => (
                <li key={f} className="overflow-hidden">
                  <span data-factor className="block font-display text-[clamp(1.25rem,2.2vw,2rem)] font-light text-gold-light">
                    {f}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-bone/70">são seis coisas que mudam o resultado e a sua experiência.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
