"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import type { InkState } from "./ink-canvas";

const InkCanvas = dynamic(() => import("./ink-canvas"), { ssr: false });

type Mode = "webgl" | "static";

type Env = { mode: Mode; lowPower: boolean };
let cachedEnv: Env | null = null;
const noopSubscribe = () => () => {};
function getEnv(): Env {
  return (cachedEnv ??= detectMode());
}

function detectMode(): Env {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const c = document.createElement("canvas");
  const gl = c.getContext("webgl2") || c.getContext("webgl");
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  return { mode: reduce || !gl ? "static" : "webgl", lowPower: coarse || cores <= 4 };
}

export function Hero({ image, imageAlt }: { image: string; imageAlt: string }) {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const ink = useRef<InkState>({ progress: 0, mouse: { x: 0.5, y: 0.5 }, force: 0 });
  const env = useSyncExternalStore(noopSubscribe, getEnv, () => null);

  useGSAP(
    () => {
      if (!env) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // entrada: o nome surge letra a letra (uma vez só, sem travar a leitura)
        const split = SplitText.create(title.current, { type: "chars", mask: "chars" });
        gsap.from(split.chars, {
          yPercent: 110,
          duration: 1.1,
          ease: "expo.out",
          stagger: { each: 0.035, from: "start" },
          delay: 0.15,
        });
        gsap.from("[data-hero-fade]", { opacity: 0, y: 12, duration: 0.8, ease: "power3.out", delay: 0.7, stagger: 0.08 });

        // rolagem: a tinta se abre e revela a tattoo; o nome se afasta
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: true,
            refreshPriority: 10, // a abertura é criada depois (aguarda WebGL); recalcula antes das seções abaixo
            onUpdate: (self) => (ink.current.progress = self.progress),
          },
        });
        tl.to(title.current, { scale: 0.86, yPercent: -18, ease: "none" }, 0)
          .to(title.current, { opacity: 0, filter: "blur(6px)", ease: "power1.in", duration: 0.35 }, 0.45)
          .to("[data-hero-fade]", { opacity: 0, ease: "none", duration: 0.3 }, 0)
          .fromTo("[data-hero-photo]", { scale: 1.12 }, { scale: 1, ease: "none" }, 0)
          .from("[data-hero-caption]", { opacity: 0, y: 16, ease: "power2.out", duration: 0.25 }, 0.7);

        return () => split.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        ink.current.progress = 1;
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [env] },
  );

  // cursor afasta a tinta; força decai quando o mouse para
  useEffect(() => {
    if (env?.mode !== "webgl") return;
    const el = root.current;
    if (!el) return;
    let idle: ReturnType<typeof setTimeout>;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ink.current.mouse = { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height };
      ink.current.force = 1;
      clearTimeout(idle);
      idle = setTimeout(() => (ink.current.force = 0.35), 900);
    };
    const onLeave = () => (ink.current.force = 0);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      clearTimeout(idle);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [env]);

  useEffect(() => {
    const id = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 300);
    return () => clearTimeout(id);
  }, [env]);

  return (
    <section ref={root} data-chapter="dark" className="relative h-svh w-full overflow-hidden" aria-label="Abertura">
      {/* camada 1: a tattoo que a tinta revela */}
      <div data-hero-photo className="absolute inset-0 will-change-transform">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/25" />
      </div>

      {/* camada 2: tinta */}
      {env?.mode === "webgl" ? (
        <InkCanvas state={ink} lowPower={env.lowPower} />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,transparent_28%,var(--ink)_62%)]" />
      )}

      {/* camada 3: nome e textos */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-bone">
        <h1
          ref={title}
          className="font-display text-center font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[clamp(2.5rem,13.5vw,13rem)] md:text-[clamp(3rem,13vw,13rem)] will-change-transform"
        >
          Leticia
          <br />
          Cardoso
        </h1>
        <p data-hero-fade className="mt-6 font-serif italic text-[clamp(1.25rem,2.2vw,2rem)]">
          histórias em arte na pele
        </p>
      </div>

      <div data-hero-fade className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[11px] text-bone/70 md:p-8 md:text-xs">
        <span>Realismo &amp; Blackwork</span>
        <span className="hidden sm:inline">role para revelar</span>
        <span>Londrina, PR</span>
      </div>

      <p data-hero-caption className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-ink/70 px-4 py-2 text-xs text-bone backdrop-blur-sm md:bottom-10">
        <span className="text-lime">●</span> relógio e leão, costas fechadas em 72h
      </p>
    </section>
  );
}
