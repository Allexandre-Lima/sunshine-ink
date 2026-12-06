"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Pequeno sol que explode em raios ao redor do botão final do orçamento. Roda uma vez ao aparecer. */
export function SunBurst({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLSpanElement>(null);
  const rays = Array.from({ length: 16 }, (_, i) => i * (360 / 16));
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({ delay: 0.35 })
          .fromTo("[data-burst-ray]", { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: 0.5, ease: "expo.out", stagger: { each: 0.015, from: "random" } })
          .to("[data-burst-ray]", { opacity: 0, y: -10, duration: 0.6, ease: "power2.out" }, 0.45)
          .fromTo("[data-burst-glow]", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.4, duration: 0.5, ease: "expo.out" }, 0)
          .to("[data-burst-glow]", { opacity: 0, duration: 0.8, ease: "power2.out" }, 0.5);
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <span ref={root} className="relative inline-flex">
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-0">
        <span data-burst-glow className="absolute -left-24 -top-24 size-48 rounded-full opacity-0" style={{ background: "radial-gradient(circle, rgba(243,220,154,0.45), transparent 65%)" }} />
        {rays.map((r) => (
          <span key={r} className="absolute left-0 top-0 h-0 w-0" style={{ transform: `rotate(${r}deg)` }}>
            <span data-burst-ray className="absolute -left-px bottom-[46px] block h-5 w-[2px] origin-bottom rounded-full bg-gold-light opacity-0" />
          </span>
        ))}
      </span>
      {children}
    </span>
  );
}
