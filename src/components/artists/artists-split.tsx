"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { artists } from "@/content/artists";

// Tela dividida: no desktop a metade ativa cresce (GSAP em flex-grow, só 2 elementos) e revela detalhes.
export function ArtistsSplit() {
  const root = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-artist]", {
          clipPath: "inset(100% 0 0 0)",
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });
        gsap.from("[data-artists-title]", { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
      });
    },
    { scope: root },
  );

  const focus = contextSafe((slug: string | null) => {
    if (!window.matchMedia("(min-width: 900px) and (hover: hover)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.utils.toArray<HTMLElement>("[data-artist]").forEach((el) => {
      const on = el.dataset.artist === slug;
      const grow = slug === null ? 1 : on ? 1.9 : 0.75;
      gsap.to(el, { flexGrow: grow, duration: reduce ? 0 : 0.7, ease: "power3.inOut", overwrite: "auto" });
      gsap.to(el.querySelectorAll("[data-detail]"), {
        opacity: on ? 1 : 0, y: on ? 0 : 12, duration: reduce ? 0 : on ? 0.45 : 0.2, delay: on && !reduce ? 0.2 : 0, stagger: on ? 0.05 : 0, ease: "power3.out", overwrite: "auto",
      });
      gsap.to(el.querySelector("[data-portrait]"), { scale: on ? 1 : 1.08, filter: on ? "grayscale(0)" : "grayscale(0.6)", duration: reduce ? 0 : 0.8, ease: "power3.out", overwrite: "auto" });
    });
  });

  return (
    <section ref={root} id="artistas" data-chapter="dark" className="px-5 py-24 md:px-10">
      <div data-artists-title className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-[clamp(2.5rem,7vw,6.5rem)] font-light leading-[0.95]">
          Duas artistas, <em className="text-gold-light">um estúdio</em>
        </h2>
        <p className="max-w-xs text-sm text-bone/60">Escolha quem vai contar a sua história. Cada uma tem seu estilo e sua agenda.</p>
      </div>

      <div className="flex flex-col gap-4 min-[900px]:h-[78svh] min-[900px]:flex-row" onMouseLeave={() => focus(null)}>
        {artists.map((a) => (
          <article
            key={a.slug}
            data-artist={a.slug}
            onMouseEnter={() => focus(a.slug)}
            className="relative flex min-h-[70svh] flex-1 basis-0 overflow-hidden rounded-sm bg-ink-2 min-[900px]:min-h-0"
          >
            {a.portrait ? (
              <Image data-portrait src={a.portrait} alt={`Trabalho de ${a.name}`} fill sizes="(min-width:900px) 60vw, 100vw" className="scale-[1.08] object-cover grayscale-[0.6]" />
            ) : (
              <div data-portrait className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(201,164,90,0.28),transparent_60%)]">
                <span className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 font-mono text-[11px] uppercase tracking-[0.3em] text-gold/70">trabalhos em breve</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

            <div className="relative mt-auto flex w-full flex-col gap-4 p-6 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold-light">{a.styles}</p>
              <h3 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-light italic leading-none">{a.name}</h3>

              <div className="flex flex-col gap-4 min-[900px]:[@media(hover:hover)]:[&>*]:opacity-0">
                {a.works.length > 0 ? (
                  <ul data-detail className="flex gap-2">
                    {a.works.map((w) => (
                      <li key={w.src} className="relative h-24 w-20 overflow-hidden rounded-sm md:h-32 md:w-24">
                        <Image src={w.src} alt={w.alt} fill sizes="96px" className="object-cover" />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p data-detail className="font-serif text-xl italic text-bone/70">Trabalhos chegando em breve.</p>
                )}
                <div data-detail className="flex flex-wrap gap-3">
                  <a
                    href="#orcamento"
                    onClick={() => window.dispatchEvent(new CustomEvent("pick-artist", { detail: a.name }))}
                    className="inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-sm font-medium text-ink transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
                  >
                    Orçamento com {a.name.split(" ")[0]}
                  </a>
                  {a.instagram && (
                    <a href={a.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-bone/25 px-5 text-sm [@media(hover:hover)]:hover:border-bone/60">
                      Instagram ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
