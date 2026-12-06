"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Luz dourada fixa que viaja pela página conforme a rolagem: o sol do logo acompanha a leitura. */
export function SunGlow() {
  const el = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(el.current, { xPercent: -50, yPercent: -50, left: "78%", top: "30%" });
      gsap.timeline({ scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1.6 } })
        .fromTo(el.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, 0.15)
        .to(el.current, { keyframes: { left: ["78%", "18%", "70%", "25%", "60%"], top: ["30%", "60%", "40%", "70%", "45%"] }, duration: 4, ease: "none" }, 0);
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el.current, { xPercent: -50, yPercent: -50, left: "75%", top: "35%", opacity: 0.7 });
    });
  });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[5] overflow-hidden mix-blend-screen">
      <div
        ref={el}
        className="absolute size-[110vmax] opacity-0"
        style={{ background: "radial-gradient(circle, rgba(232,196,120,0.16) 0%, rgba(201,164,90,0.07) 28%, transparent 60%)" }}
      />
    </div>
  );
}
