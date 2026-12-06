"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

/** O estúdio como marca: frase que acende ao ler, fotos do espaço e o marquee. Texto factual até o estúdio validar. */
export function Studio({ projectCount }: { projectCount: number }) {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(line.current, { type: "words" });
        gsap.fromTo(split.words, { opacity: 0.12 }, {
          opacity: 1, ease: "none", stagger: 0.08,
          scrollTrigger: { trigger: line.current, start: "top 80%", end: "bottom 45%", scrub: true },
        });
        // raio dourado que se desenha ao entrar
        gsap.fromTo("[data-studio-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: "[data-studio-rule]", start: "top 85%" } });
        gsap.utils.toArray<HTMLElement>("[data-studio-photo]").forEach((el, i) => {
          gsap.fromTo(el, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 1.6, ease: "expo.out", delay: i * 0.12, scrollTrigger: { trigger: el, start: "top 85%" } });
          gsap.fromTo(el.querySelector("img"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.from("[data-studio-fact]", { opacity: 0, y: 16, duration: 0.8, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: "[data-studio-facts]", start: "top 85%" } });
        gsap.utils.toArray<HTMLElement>("[data-count-to]").forEach((el) => {
          const end = Number(el.dataset.countTo);
          const o = { v: 0 };
          gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
        });
        gsap.to("[data-marquee-track]", { xPercent: -50, ease: "none", duration: 32, repeat: -1 });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  const marquee = Array.from({ length: 6 }, () => "histórias em arte na pele");
  const stats = [
    { n: projectCount, suffix: "", label: "trabalhos no portfólio" },
    { n: 2, suffix: "", label: "artistas no estúdio" },
    { n: 72, suffix: "h", label: "no maior fechamento" },
  ];
  const facts = [
    { k: "onde", v: `${site.address}\n${site.city}` },
    { k: "quem", v: "Leticia Cardoso\nLuisa" },
    { k: "como", v: "Atendimento com hora marcada\nOrçamento pelo WhatsApp" },
  ];

  return (
    <section ref={root} id="estudio" data-chapter="dark" className="relative overflow-hidden" aria-labelledby="estudio-titulo">
      <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-24 md:px-10 lg:pb-28 lg:pt-36">
        <h2 id="estudio-titulo" className="label">o estúdio</h2>
        <p ref={line} className="mt-6 max-w-5xl font-display text-[clamp(2.25rem,5.4vw,5.5rem)] font-light leading-[1.02] text-balance">
          Um lugar em Londrina onde cada traço começa por uma <em>história</em>.
        </p>
        <div data-studio-rule className="mt-14 h-px origin-left bg-gradient-to-r from-gold via-gold-light to-transparent" />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div data-studio-photo className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-2 lg:aspect-[5/6]">
            <Image src="/work/costas-maior-projeto-leao.jpg" alt="Costas fechadas com leão em realismo" fill sizes="(min-width:1024px) 58vw, 100vw" className="scale-[1.18] object-cover object-[50%_30%]" />
          </div>
          <div className="flex flex-col justify-between gap-10">
            <div data-studio-photo className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-2">
              <Image src="/work/polvo-perna.jpg" alt="Polvo fechando joelho e canela" fill sizes="(min-width:1024px) 40vw, 100vw" className="scale-[1.18] object-cover object-[50%_35%]" />
            </div>
            <dl className="grid grid-cols-3 gap-4 border-y border-gold/15 py-6">
              {stats.map((st) => (
                <div key={st.label}>
                  <dd className="font-display text-[clamp(2.5rem,4vw,3.75rem)] font-light leading-none text-gold-light">
                    <span data-count-to={st.n}>{st.n}</span>{st.suffix}
                  </dd>
                  <dt className="mt-2 text-xs text-bone/60">{st.label}</dt>
                </div>
              ))}
            </dl>
            <dl data-studio-facts className="grid grid-cols-3 gap-4 text-sm">
              {facts.map((f) => (
                <div key={f.k} data-studio-fact>
                  <dt className="label">{f.k}</dt>
                  <dd className="mt-2 whitespace-pre-line leading-relaxed text-bone/75">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="border-y border-bone/10 py-4" aria-hidden>
        <div data-marquee-track className="flex w-max gap-10 whitespace-nowrap font-serif text-[clamp(1.75rem,3.4vw,3rem)] italic">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="text-[0.6em] not-italic text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
