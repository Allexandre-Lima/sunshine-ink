"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { whenIntroDone } from "@/lib/intro";

// Raios gerados de forma determinística (sem Math.random no render, evita diferença SSR/cliente)
const RAYS = Array.from({ length: 72 }, (_, i) => {
  const a = (i / 72) * Math.PI * 2;
  const n = Math.sin(i * 12.9898) * 43758.5453;
  const r = n - Math.floor(n);
  const inner = 70 + r * 30;
  const len = 160 + ((i % 3) * 70) + r * 140;
  return {
    x1: Math.cos(a) * inner, y1: Math.sin(a) * inner,
    x2: Math.cos(a) * (inner + len), y2: Math.sin(a) * (inner + len),
    w: 1 + (i % 4 === 0 ? 1.4 : r * 0.8),
    len,
  };
});

export function SunHero({ image }: { image: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { reduce } = ctx.conditions as { reduce: boolean };
          const rays = gsap.utils.toArray<SVGLineElement>("[data-ray]");
          const split = SplitText.create("[data-sun-title]", { type: "chars", mask: "chars" });

          if (reduce) {
            gsap.set(rays, { strokeDashoffset: 0 });
            return;
          }

          // 1) o sol nasce: núcleo acende, raios se desenham do centro para fora, depois o nome sobe
          const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
          const stopWait = whenIntroDone(() => intro.play());
          intro
            .from("[data-sun-core]", { scale: 0, opacity: 0, duration: 1.4, transformOrigin: "50% 50%" })
            .to(rays, { strokeDashoffset: 0, duration: 1.6, stagger: { each: 0.012, from: "random" } }, 0.15)
            .from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.035 }, 0.7)
            .from("[data-sun-sub]", { opacity: 0, y: 12, duration: 0.8, stagger: 0.08 }, 1.2);

          // respiração contínua do sol (bem sutil)
          gsap.to("[data-sun-svg]", { rotate: 360, duration: 240, ease: "none", repeat: -1, transformOrigin: "50% 50%" });

          // 2) ao rolar: o sol cresce e vira luz que revela o estúdio
          const tl = gsap.timeline({
            scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", scrub: 0.8, pin: true, refreshPriority: 10 },
          });
          // raios inclinam de leve na direção do mouse (só com mouse)
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            const rx = gsap.quickTo("[data-sun-tilt]", "rotationX", { duration: 1.2, ease: "power3.out" });
            const ry = gsap.quickTo("[data-sun-tilt]", "rotationY", { duration: 1.2, ease: "power3.out" });
            const onMove = (e: PointerEvent) => {
              rx(((e.clientY / innerHeight) - 0.5) * -14);
              ry(((e.clientX / innerWidth) - 0.5) * 18);
            };
            root.current!.addEventListener("pointermove", onMove);
          }
          tl.to("[data-sun-wrap]", { scale: 4.5, ease: "power2.in" }, 0)
            .to("[data-sun-tilt]", { rotation: 75, ease: "power1.in" }, 0)
            .to(rays, { opacity: 0, ease: "none" }, 0.2)
            .to("[data-sun-core]", { opacity: 0, ease: "none", duration: 0.5 }, 0.35)
            .to("[data-sun-title], [data-sun-sub]", { opacity: 0, y: -40, filter: "blur(6px)", ease: "none", duration: 0.4 }, 0)
            .fromTo("[data-sun-photo]", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "power2.inOut" }, 0.15)
            .fromTo("[data-sun-photo] img", { scale: 1.25 }, { scale: 1, ease: "none" }, 0.15)
            .from("[data-sun-caption]", { opacity: 0, y: 20, duration: 0.3 }, 0.75);

          ScrollTrigger.refresh();
          return () => stopWait();
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-svh overflow-hidden bg-ink">
      <div data-sun-photo className="absolute inset-0" style={{ clipPath: "circle(0% at 50% 50%)" }}>
        <Image src={image} alt="Costas fechadas com relógio, leão e rosas, feitas no Sunshine Ink" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_30%,rgba(10,9,7,0.75))]" />
        <p data-sun-caption className="absolute bottom-8 left-5 max-w-sm font-serif text-2xl italic text-bone md:left-10 md:text-3xl">
          Um estúdio em Londrina para histórias que ficam na pele.
        </p>
      </div>

      <div data-sun-wrap className="pointer-events-none absolute inset-0 [perspective:1200px]">
        <div data-sun-tilt className="absolute inset-0">
        <svg data-sun-svg viewBox="-520 -520 1040 1040" className="absolute left-1/2 top-1/2 h-[min(130vw,130svh)] w-[min(130vw,130svh)] -translate-x-1/2 -translate-y-1/2" aria-hidden>
          <defs>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3dc9a" />
              <stop offset="0.5" stopColor="#c9a45a" />
              <stop offset="1" stopColor="#8a6a2e" />
            </linearGradient>
            <radialGradient id="core">
              <stop offset="0" stopColor="#fff3cf" />
              <stop offset="0.45" stopColor="#d9b56a" stopOpacity="0.9" />
              <stop offset="1" stopColor="#d9b56a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle data-sun-core r="120" fill="url(#core)" />
          {RAYS.map((r, i) => (
            <line
              key={i}
              data-ray
              x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2}
              stroke="url(#gold)" strokeWidth={r.w} strokeLinecap="round"
              strokeDasharray={r.len} strokeDashoffset={r.len}
            />
          ))}
        </svg>
        </div>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 pb-[18svh] text-center">
        <h1 data-sun-title className="font-display text-[clamp(3.25rem,17vw,11rem)] uppercase leading-[0.95] md:text-[clamp(3rem,12vw,11rem)] tracking-[0.06em] text-bone">
          <span className="block md:inline">Sunshine</span> <span className="block md:inline">Ink</span>
        </h1>
      </div>
      <div className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 text-center">
        <p data-sun-sub className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold-light">Estúdio de tatuagem · Londrina</p>
        <p data-sun-sub className="font-serif text-xl italic text-bone/80">Leticia Cardoso &amp; Luisa</p>
      </div>
    </section>
  );
}
