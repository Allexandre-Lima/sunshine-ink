"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// meio sol do logo: raios abrindo para baixo a partir de um ponto, desenhados com a rolagem
const RAYS = Array.from({ length: 23 }, (_, i) => {
  const a = Math.PI * (0.08 + (i / 22) * 0.84);
  const len = 60 + (i % 2 ? 0 : 26) + (i % 5 === 0 ? 18 : 0);
  return { x2: Math.cos(a) * len, y2: Math.sin(a) * len, len };
});

export function SunDivider() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 45%", scrub: 0.6 } });
        tl.fromTo("[data-div-line]", { scaleX: 0 }, { scaleX: 1, ease: "power2.out" }, 0)
          .fromTo("[data-div-ray]", { strokeDashoffset: (i, t: SVGLineElement) => Number(t.getAttribute("data-len")) }, { strokeDashoffset: 0, stagger: { each: 0.02, from: "center" }, ease: "power2.out" }, 0.1);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set("[data-div-ray]", { strokeDashoffset: 0 }); });
    },
    { scope: root },
  );
  return (
    <div ref={root} aria-hidden className="relative z-10 flex items-start justify-center gap-0 px-5 md:px-10">
      <span data-div-line className="mt-0 h-px flex-1 origin-right bg-gradient-to-l from-gold/70 to-transparent" />
      <svg viewBox="-100 0 200 110" className="w-[clamp(120px,14vw,200px)] shrink-0">
        {RAYS.map((r, i) => (
          <line key={i} data-div-ray data-len={r.len} x1={0} y1={0} x2={r.x2} y2={r.y2} stroke="#c9a45a" strokeWidth={0.8} strokeLinecap="round" strokeDasharray={r.len} strokeDashoffset={r.len} />
        ))}
      </svg>
      <span data-div-line className="h-px flex-1 origin-left bg-gradient-to-r from-gold/70 to-transparent" />
    </div>
  );
}
