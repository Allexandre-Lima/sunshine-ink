"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/content/types";

const label: Record<string, string> = {
  realismo: "Realismo",
  blackwork: "Blackwork",
  fechamentos: "Fechamento",
  homenagens: "Homenagem",
  coberturas: "Cobertura",
  delicadas: "Delicada",
};

/**
 * Capítulos na horizontal. Desktop: a seção fixa e a rolagem vertical move os
 * projetos de lado, um por vez. Celular / reduzir movimento: cartões com scroll-snap nativo.
 */
export function Chapters({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;

        const move = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        // dentro de cada capítulo: a foto desliza mais devagar que o quadro (profundidade)
        gsap.utils.toArray<HTMLElement>("[data-chapter-photo]").forEach((img) => {
          gsap.fromTo(img, { xPercent: -8 }, {
            xPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: img.parentElement, containerAnimation: move, start: "left right", end: "right left", scrub: true },
          });
        });

        // texto entra quando o capítulo chega ao centro
        gsap.utils.toArray<HTMLElement>("[data-chapter-text]").forEach((t) => {
          gsap.from(t.children, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.06,
            scrollTrigger: { trigger: t, containerAnimation: move, start: "left 75%", toggleActions: "play none none reverse" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-chapter="dark" className="relative overflow-hidden" aria-labelledby="capitulos-titulo">
      <div
        ref={track}
        className="flex min-h-svh snap-x snap-mandatory items-center gap-6 overflow-x-auto px-5 py-16 [scrollbar-width:none] min-[900px]:snap-none min-[900px]:gap-[6vw] min-[900px]:overflow-visible min-[900px]:px-[8vw] min-[900px]:py-0 motion-reduce:min-[900px]:overflow-x-auto"
      >
        {/* abertura dos capítulos */}
        <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-center min-[900px]:w-[38vw]">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold-light">trabalhos do estúdio</p>
          <h2 id="capitulos-titulo" className="mt-4 font-display text-[clamp(2.25rem,5vw,5.5rem)] font-light leading-[0.95] tracking-tight">
            Cada tattoo
            <br />
            tem um
            <br />
            capítulo
          </h2>
          <p className="mt-6 max-w-sm font-serif text-xl italic leading-snug text-bone/80">
            Role para o lado e conheça algumas das histórias que já passaram pela cadeira.
          </p>
        </div>

        {projects.map((p, i) => (
          <article
            key={p.slug}
            className="grid w-[82vw] shrink-0 snap-center grid-rows-[auto_auto] gap-5 min-[900px]:h-[78svh] min-[900px]:w-[min(72vw,1100px)] min-[900px]:grid-cols-[1.15fr_1fr] min-[900px]:grid-rows-1 min-[900px]:gap-10"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-2 min-[900px]:aspect-auto">
              <Image
                data-chapter-photo
                src={p.images[0].src}
                alt={p.images[0].alt}
                fill
                sizes="(min-width: 900px) 42vw, 82vw"
                className="scale-[1.18] object-cover"
              />
            </div>
            <div data-chapter-text className="flex flex-col justify-end gap-4 min-[900px]:pb-6">
              <p className="text-xs text-bone/50">
                cap. {i + 1} · {p.bodyPart} · por {p.artist === "leticia" ? "Leticia" : "Luisa"}
              </p>
              <h3 className="font-display text-[clamp(1.75rem,3.6vw,3.75rem)] font-light leading-none italic">{p.title}</h3>
              {p.story ? (
                <p className="max-w-md font-serif text-[clamp(1.15rem,1.6vw,1.5rem)] italic leading-snug text-bone/85">“{p.story}”</p>
              ) : null}
              <Link href={`/projetos/${p.slug}`} className="w-fit text-sm text-gold-light underline-offset-4 hover:underline">
                ler o capítulo →
              </Link>
              <ul className="flex flex-wrap gap-2 pt-1">
                {p.categories.map((c) => (
                  <li key={c} className="rounded-full border border-bone/20 px-3 py-1 text-[11px] text-bone/70">
                    {label[c]}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <Link
          href="/projetos"
          className="flex w-[70vw] shrink-0 snap-end flex-col justify-center gap-3 min-[900px]:w-[30vw]"
        >
          <span className="text-xs text-bone/50">e muito mais</span>
          <span className="font-display text-[clamp(2rem,4vw,4rem)] font-light leading-[0.95] tracking-tight">
            Ver todos os trabalhos →
          </span>
        </Link>
      </div>
    </section>
  );
}
