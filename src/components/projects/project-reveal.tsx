"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Entrada da página de projeto: foto abre com clip-path, texto sobe em sequência. */
export function ProjectReveal({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo("[data-reveal-photo]", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, stagger: 0.12 })
          .from("[data-reveal]", { y: 22, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0.25)
          // a ficha se escreve linha a linha, como à mão
          .from("[data-ficha] dt", { opacity: 0, y: 8, duration: 0.4, stagger: 0.12, ease: "power3.out" }, 0.7)
          .fromTo("[data-ficha-line]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, stagger: 0.18, ease: "power2.inOut" }, 0.85);
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return <div ref={root}>{children}</div>;
}
