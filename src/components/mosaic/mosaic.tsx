"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/content/types";

// tamanhos na parede final (6 colunas x 4 linhas no desktop); o índice FOCUS é o projeto que ganha o zoom
// posição explícita de cada peça (coluna / linha) para a parede fechar sem buracos
const SPANS = [
  ["1 / 3", "1 / 3"], ["3 / 4", "1 / 3"], ["4 / 5", "1 / 2"], ["5 / 6", "1 / 2"], ["6 / 7", "1 / 3"], ["4 / 6", "2 / 3"],
  ["1 / 3", "3 / 5"], ["3 / 4", "3 / 4"], ["3 / 4", "4 / 5"], ["4 / 6", "3 / 4"], ["4 / 5", "4 / 5"], ["5 / 6", "4 / 5"], ["6 / 7", "3 / 5"],
];
const FOCUS = 6;
const FOCUS_SLUG = "costas-las-vegas";

// pseudo-aleatório determinístico para o "caos" inicial
const rnd = (i: number, k: number) => {
  const n = Math.sin(i * 91.7 + k * 13.3) * 43758.5453;
  return n - Math.floor(n);
};

export function Mosaic({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);
  // o projeto em foco vai para a posição FOCUS (peça grande no meio da parede)
  const pool = projects.filter((p) => p.slug !== FOCUS_SLUG);
  const chosen = projects.find((p) => p.slug === FOCUS_SLUG) ?? pool[FOCUS];
  const list = [...pool.slice(0, FOCUS), chosen, ...pool.slice(FOCUS)].slice(0, SPANS.length);
  const focus = list[FOCUS];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]");
        const focusEl = tiles[FOCUS];
        const others = tiles.filter((_, i) => i !== FOCUS);

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: "[data-mosaic-stage]", start: "top top", end: "+=260%", scrub: 1, pin: true, invalidateOnRefresh: true },
        });

        // 1) peças espalhadas em profundidade se encaixam na parede
        tl.from("[data-mosaic-intro]", { opacity: 0, y: 30, duration: 0.3 }, 0)
          .from(tiles, {
            x: (i) => (rnd(i, 1) - 0.5) * window.innerWidth * 0.9,
            y: (i) => (rnd(i, 2) - 0.5) * window.innerHeight * 1.1,
            z: (i) => -400 - rnd(i, 3) * 900,
            rotationX: (i) => (rnd(i, 4) - 0.5) * 50,
            rotationY: (i) => (rnd(i, 5) - 0.5) * 60,
            rotation: (i) => (rnd(i, 6) - 0.5) * 18,
            opacity: 0,
            duration: 1.2,
            stagger: { each: 0.05, from: "random" },
          }, 0.1)
          .to("[data-mosaic-intro]", { opacity: 0, y: -30, duration: 0.3 }, 1.1)
          // 2) a parede respira e o projeto em foco cresce até ocupar a tela
          .to(others, { opacity: 0.12, filter: "grayscale(1)", duration: 0.5, ease: "none" }, 1.6)
          .to(focusEl, {
            x: () => window.innerWidth / 2 - (focusEl.offsetLeft + focusEl.offsetWidth / 2) - (focusEl.offsetParent as HTMLElement).offsetLeft,
            y: () => window.innerHeight / 2 - (focusEl.offsetTop + focusEl.offsetHeight / 2) - (focusEl.offsetParent as HTMLElement).offsetTop,
            scale: () => Math.max(window.innerWidth / focusEl.offsetWidth, window.innerHeight / focusEl.offsetHeight),
            borderRadius: 0,
            duration: 1,
            ease: "power2.inOut",
          }, 1.6)
          .fromTo("[data-focus-copy] > *", { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.4 }, 2.35)
          .to({}, { duration: 0.4 });
      });

      // celular / movimento reduzido: só entrada suave das peças
      mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((t, i) => {
          gsap.from(t, { opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.94, duration: 0.8, ease: "power3.out", delay: (i % 2) * 0.06, scrollTrigger: { trigger: t, start: "top 90%" } });
        });
        gsap.set("[data-focus-copy] > *", { opacity: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="trabalhos" data-chapter="dark" aria-labelledby="mosaico-titulo">
      <div data-mosaic-stage className="relative min-[900px]:h-svh min-[900px]:overflow-hidden">
        <div data-mosaic-intro className="pointer-events-none px-5 pt-24 md:px-10 min-[900px]:absolute min-[900px]:inset-0 min-[900px]:z-20 min-[900px]:grid min-[900px]:place-items-center min-[900px]:pt-0 min-[900px]:text-center">
          <div>
            <p className="label">trabalhos do estúdio</p>
            <h2 id="mosaico-titulo" className="mt-4 font-display text-[clamp(2.5rem,7vw,7rem)] font-light leading-[0.95] min-[900px]:[text-shadow:0_4px_40px_rgba(10,9,7,0.9)]">
              Histórias que <em className="text-gold-light">ficaram</em>
            </h2>
          </div>
        </div>

        <ul
          className="mt-10 grid grid-cols-2 gap-3 px-5 [perspective:1400px] min-[900px]:mt-0 min-[900px]:h-full min-[900px]:grid-cols-6 min-[900px]:grid-rows-4 min-[900px]:gap-3 min-[900px]:px-10 min-[900px]:py-20"
        >
          {list.map((p, i) => (
            <li key={p.slug} data-tile style={{ "--gc": SPANS[i][0], "--gr": SPANS[i][1] } as React.CSSProperties} className={`group relative overflow-hidden rounded-sm bg-ink-2 [transform-style:preserve-3d] ${i === FOCUS ? "z-10" : ""} min-[900px]:[grid-column:var(--gc)] min-[900px]:[grid-row:var(--gr)] aspect-[4/5] min-[900px]:aspect-auto`}>
              <Link href={`/projetos/${p.slug}`} data-cursor="ver" className="absolute inset-0" aria-label={`${p.title}, ${p.bodyPart}`}>
                <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="(min-width:900px) 34vw, 50vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.06]" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100" />
                <span className="absolute inset-0 rounded-sm ring-1 ring-inset ring-gold/0 transition-[box-shadow] duration-300 [@media(hover:hover)]:group-hover:ring-gold/60" />
                <span className="absolute bottom-3 left-3 right-3 translate-y-2 font-display text-xl italic opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                  {p.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* texto do projeto em foco, por cima do zoom */}
        <div data-focus-copy className="relative z-30 flex flex-col items-start gap-3 px-5 pb-16 pt-10 md:px-10 min-[900px]:pointer-events-none min-[900px]:absolute min-[900px]:inset-x-0 min-[900px]:bottom-0 min-[900px]:bg-gradient-to-t min-[900px]:from-ink min-[900px]:via-ink/60 min-[900px]:to-transparent min-[900px]:pb-14 min-[900px]:pt-40">
          <p className="label opacity-0">em destaque · {focus.bodyPart}</p>
          <h3 className="font-display text-[clamp(3rem,8vw,8rem)] font-light italic leading-[0.9] opacity-0">{focus.title}</h3>
          {focus.story && <p className="max-w-xl font-serif text-xl italic text-bone/80 opacity-0">“{focus.story}”</p>}
          <div className="pointer-events-auto flex flex-wrap gap-3 opacity-0">
            <Link href={`/projetos/${focus.slug}`} data-magnetic className="inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-sm font-medium text-ink transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]">
              Ver o projeto
            </Link>
            <Link href="/projetos" className="inline-flex min-h-11 items-center rounded-full border border-bone/25 px-5 text-sm [@media(hover:hover)]:hover:border-bone/60">
              Todos os trabalhos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
