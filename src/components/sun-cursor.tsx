"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Cursor de sol (só com mouse): ponto preciso + halo de raios com leve atraso; cresce sobre fotos e mostra "ver".
 *  Elementos com [data-magnetic] puxam de leve na direção do ponteiro. */
export function SunCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    document.documentElement.classList.add("has-sun-cursor");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3.out" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3.out" });
    const hx = gsap.quickTo(halo.current, "x", { duration: 0.45, ease: "power3.out" });
    const hy = gsap.quickTo(halo.current, "y", { duration: 0.45, ease: "power3.out" });
    gsap.to(halo.current!.querySelector("svg"), { rotate: 360, duration: 18, ease: "none", repeat: -1 });

    let mode = "";
    const setMode = (m: string) => {
      if (m === mode) return;
      mode = m;
      gsap.to(halo.current, { scale: m === "ver" ? 2.6 : m === "link" ? 0.55 : 1, opacity: m === "hide" ? 0 : 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
      gsap.to(dot.current, { scale: m === "link" ? 1.8 : m === "ver" ? 0 : 1, opacity: m === "hide" ? 0 : 1, duration: 0.25, ease: "power3.out", overwrite: "auto" });
      gsap.to(label.current, { opacity: m === "ver" ? 1 : 0, duration: 0.2, overwrite: "auto" });
    };

    let magnet: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      dx(e.clientX); dy(e.clientY); hx(e.clientX); hy(e.clientY);
      const t = e.target as HTMLElement;
      const typing = t.closest("input, textarea, select");
      setMode(typing ? "hide" : t.closest("[data-cursor='ver']") ? "ver" : t.closest("a, button, label") ? "link" : "");
      const m = t.closest<HTMLElement>("[data-magnetic]");
      if (m !== magnet && magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        gsap.to(m, { x: (e.clientX - (r.left + r.width / 2)) * 0.25, y: (e.clientY - (r.top + r.height / 2)) * 0.3, duration: 0.4, ease: "power3.out" });
      }
    };
    const leave = () => setMode("hide");
    const enter = () => setMode("");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      document.documentElement.classList.remove("has-sun-cursor");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95] hidden [.has-sun-cursor_&]:block">
      <div ref={halo} className="absolute -left-5 -top-5 grid size-10 place-items-center text-gold-light">
        <svg viewBox="-20 -20 40 40" className="size-10">
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const r2 = i % 2 ? 14 : 18;
            return <line key={i} x1={Math.cos(a) * 9} y1={Math.sin(a) * 9} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />;
          })}
        </svg>
        <span ref={label} className="absolute font-mono text-[5px] uppercase tracking-[0.2em] text-gold-light opacity-0">ver</span>
      </div>
      <div ref={dot} className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-gold-light" />
    </div>
  );
}
