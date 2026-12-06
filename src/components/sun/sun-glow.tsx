"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** A luz do dia: o sol de fundo viaja pela página e muda de cor com a "hora" (manhã clara, pôr do sol âmbar). */
export function SunGlow() {
  const el = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(el.current, { xPercent: -50, yPercent: -50, left: "78%", top: "30%" });
      gsap.timeline({ scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1.6 } })
        .fromTo(el.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, 0.15)
        .to(el.current, { keyframes: { left: ["78%", "18%", "50%", "75%", "25%", "50%"], top: ["30%", "55%", "20%", "45%", "70%", "85%"], scale: [0.8, 0.9, 1.15, 1, 1.05, 1.25] }, duration: 4, ease: "none" }, 0)
        .fromTo("[data-glow-dawn]", { opacity: 1 }, { opacity: 0.35, duration: 2, ease: "none" }, 2)
        .fromTo("[data-glow-dusk]", { opacity: 0 }, { opacity: 1, duration: 2, ease: "none" }, 2);
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el.current, { xPercent: -50, yPercent: -50, left: "75%", top: "35%", opacity: 0.7 });
    });
  });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[5] overflow-hidden mix-blend-screen">
      <div ref={el} className="absolute size-[110vmax] opacity-0">
        <div data-glow-dawn className="absolute inset-0" style={{ background: "radial-gradient(circle, rgba(243,220,154,0.15) 0%, rgba(201,164,90,0.06) 28%, transparent 60%)" }} />
        <div data-glow-dusk className="absolute inset-0 opacity-0" style={{ background: "radial-gradient(circle, rgba(236,150,70,0.17) 0%, rgba(190,100,40,0.07) 30%, transparent 62%)" }} />
      </div>
    </div>
  );
}
