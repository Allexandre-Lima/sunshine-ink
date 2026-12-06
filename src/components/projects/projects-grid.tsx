"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Flip, gsap, useGSAP } from "@/lib/gsap";
import type { Category, Project } from "@/content/types";
import { categoryLabel } from "@/content/labels";

const filters: ("todos" | Category)[] = ["todos", "realismo", "blackwork", "fechamentos", "homenagens", "coberturas", "delicadas"];

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const [active, setActive] = useState<(typeof filters)[number]>("todos");
  const [artist, setArtist] = useState<"todas" | "leticia" | "luisa">("todas");

  // Flip: grava as posições antes da troca e anima até as novas (as fotos se reorganizam em vez de piscar)
  useGSAP(
    () => {
      if (!flipState.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      Flip.from(flipState.current, {
        duration: reduce ? 0 : 0.6,
        ease: "power3.inOut",
        absolute: true,
        stagger: 0.02,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: reduce ? 0 : 0.4, ease: "power3.out" }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.96, duration: reduce ? 0 : 0.25, ease: "power2.out" }),
      });
      flipState.current = null;
    },
    { scope: root, dependencies: [active, artist] },
  );

  const pickArtist = (v: typeof artist) => {
    if (v === artist) return;
    flipState.current = Flip.getState(root.current!.querySelectorAll("[data-flip-item]"));
    setArtist(v);
  };
  const visible = projects.filter((p) => (active === "todos" || p.categories.includes(active)) && (artist === "todas" || p.artist === artist));

  const count = (f: (typeof filters)[number]) =>
    projects.filter((p) => (f === "todos" || p.categories.includes(f)) && (artist === "todas" || p.artist === artist)).length;

  const pick = (f: (typeof filters)[number]) => {
    if (f === active) return;
    flipState.current = Flip.getState(root.current!.querySelectorAll("[data-flip-item]"));
    setActive(f);
  };

  return (
    <div ref={root}>
      <div className="mt-10 flex flex-wrap gap-6 border-b border-bone/10 pb-4" role="group" aria-label="Filtrar por artista">
        {(["todas", "leticia", "luisa"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={artist === v}
            onClick={() => pickArtist(v)}
            className={`min-h-11 font-display text-2xl italic transition-colors duration-150 md:text-3xl ${artist === v ? "text-gold-light" : "text-bone/40 [@media(hover:hover)]:hover:text-bone/80"}`}
          >
            {v === "todas" ? "Todas as artistas" : v === "leticia" ? "Leticia" : "Luisa"}
            <sup className="ml-1 font-mono text-xs not-italic opacity-60">{projects.filter((p) => v === "todas" || p.artist === v).length}</sup>
          </button>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar por estilo">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => pick(f)}
            className={`min-h-11 rounded-full border px-4 text-sm transition-[transform,background-color,color,border-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] ${
              active === f ? "border-gold bg-gold text-ink" : "border-bone/20 [@media(hover:hover)]:hover:border-bone/60"
            }`}
          >
            {f === "todos" ? "Todos" : categoryLabel[f]}
            <sup className="ml-1 font-mono text-[10px] opacity-60">{count(f)}</sup>
          </button>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {projects.map((p) => {
          const show = visible.includes(p);
          return (
            <li key={p.slug} data-flip-id={p.slug} data-flip-item className={show ? "" : "hidden"}>
              <Link href={`/projetos/${p.slug}`} data-cursor="ver" className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-2">
                  <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="(min-width:1024px) 24vw, (min-width:768px) 32vw, 48vw" className="object-cover transition-transform duration-500 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.04]" />
                </div>
                <p className="mt-3 font-display text-sm font-light tracking-tight md:text-base">{p.title}</p>
                <p className="text-xs text-bone/50">{p.bodyPart}</p>
              </Link>
            </li>
          );
        })}
      </ul>
      {visible.length === 0 && <p className="mt-6 font-serif text-2xl italic text-bone/60">Os trabalhos da Luisa entram aqui em breve.</p>}
    </div>
  );
}
