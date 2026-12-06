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
          .from("[data-reveal]", { y: 22, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0.25);
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return <div ref={root}>{children}</div>;
}
