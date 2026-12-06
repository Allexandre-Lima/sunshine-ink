"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markIntroDone } from "@/lib/intro";
import { SunshineLogo } from "@/components/sun/sunshine-logo";

/** Primeira visita: os raios da logo se desenham enquanto o site carrega (0 a 100) e a cortina sobe. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (window.__introDone) {
        setGone(true);
        return;
      }
      const rays = gsap.utils.toArray<SVGLineElement>("[data-logo-ray]");
      gsap.set(rays, { strokeDashoffset: (_i, el: SVGLineElement) => Number(el.dataset.len) });
      const count = { v: 0 };
      const out = root.current!.querySelector<HTMLElement>("[data-count]")!;
      const ready = Promise.all([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]);

      const tl = gsap.timeline();
      tl.from("[data-pre-logo] text", { opacity: 0, y: 16, duration: 0.8, ease: "power3.out" }, 0)
        .to(rays, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out", stagger: { each: 0.02, from: "center" } }, 0.1)
        .to(count, { v: 86, duration: 1.4, ease: "power1.out", onUpdate: () => { out.textContent = String(Math.round(count.v)).padStart(3, "0"); } }, 0);

      ready.then(() => {
        gsap.timeline({ onComplete: () => setGone(true) })
          .to(count, { v: 100, duration: 0.35, ease: "power2.out", onUpdate: () => { out.textContent = String(Math.round(count.v)).padStart(3, "0"); } })
          .to("[data-pre-logo]", { scale: 0.92, opacity: 0, duration: 0.5, ease: "power2.inOut" }, "+=0.1")
          .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, "-=0.2")
          .add(() => markIntroDone(), "-=0.55");
      });
    },
    { scope: root },
  );

  if (gone) return null;
  return (
    <div ref={root} data-preloader aria-hidden className="fixed inset-0 z-[100] grid place-items-center bg-ink" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
      <div data-pre-logo className="w-[min(78vw,620px)]">
        <SunshineLogo className="w-full" />
      </div>
      <p className="absolute bottom-8 right-8 font-mono text-xs tracking-[0.3em] text-gold-light"><span data-count>000</span></p>
      <p className="absolute bottom-8 left-8 font-mono text-[10px] uppercase tracking-[0.3em] text-bone/40">o sol está nascendo</p>
    </div>
  );
}
