"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/** Manifesto montado só com frases que a Leticia escreveu nas legendas. */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const quote = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // a frase "acende" palavra por palavra conforme a leitura avança
        const split = SplitText.create(quote.current, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: quote.current, start: "top 78%", end: "bottom 42%", scrub: true },
          },
        );
        // retrato abre de baixo para cima
        gsap.fromTo(
          "[data-manifesto-photo]",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-manifesto-photo]", start: "top 80%" },
          },
        );
        gsap.from("[data-manifesto-line]", {
          y: 18,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-manifesto-lines]", start: "top 82%" },
        });
        // marquee contínuo
        gsap.to("[data-marquee-track]", { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const marquee = Array.from({ length: 6 }, () => "histórias em arte na pele");

  return (
    <section ref={root} data-chapter="light" className="relative overflow-hidden" aria-labelledby="manifesto-titulo">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-20 pt-24 md:px-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pb-32 lg:pt-36">
        <div>
          <h2 id="manifesto-titulo" className="text-xs text-ink/60">
            fiz dos meus chifres uma bela limonada
          </h2>
          <p
            ref={quote}
            className="mt-6 font-display text-[clamp(2rem,4.6vw,4.75rem)] font-semibold uppercase leading-[1.02] tracking-tight text-balance"
          >
            O que parecia o fim virou um novo começo.
          </p>

          <div data-manifesto-lines className="mt-12 grid max-w-2xl gap-6 md:grid-cols-2">
            <p data-manifesto-line className="font-serif text-xl italic leading-snug">
              “Fui traída, e o que parecia o fim virou um novo começo. Transformei a dor em arte na pele de muita gente.”
            </p>
            <p data-manifesto-line className="font-serif text-xl italic leading-snug">
              “Hoje tenho muito orgulho do meu início e de tudo que vivi até aqui.”
            </p>
            <p data-manifesto-line className="text-sm leading-relaxed text-ink/70 md:col-span-2">
              Coisas que eu sempre aviso antes de te tatuar: falo na lata, mas é com amor, eu juro.
              <span className="mt-2 block text-ink/50">Leticia Cardoso</span>
            </p>
          </div>
        </div>

        <figure className="self-end">
          <div data-manifesto-photo className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bone-2 lg:aspect-[3/4]">
            <Image
              src="/work/leticia-estudio-retrato.jpg"
              alt="Leticia sentada na cadeira do estúdio em Londrina"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[45%_30%]"
            />
          </div>
          <figcaption className="mt-3 flex justify-between text-xs text-ink/60">
            <span>Estúdio Sunshine Ink</span>
            <span>Paes Lemes, 751 · Sala 8 · Londrina</span>
          </figcaption>
        </figure>
      </div>

      <div className="border-y border-ink/10 py-4" aria-hidden>
        <div data-marquee-track className="flex w-max gap-10 whitespace-nowrap font-serif text-[clamp(1.5rem,3vw,2.5rem)] italic">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="text-[0.6em] not-italic text-ink/40">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
