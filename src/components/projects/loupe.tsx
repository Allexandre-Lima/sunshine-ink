"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Lupa de luz sobre a capa: com mouse aparece ao passar; no celular, toque em "ampliar" e arraste o dedo. */
export function Loupe({ src, children }: { src: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [touchMode, setTouchMode] = useState(false);
  const ZOOM = 2.4;
  const SIZE = 220;

  const { contextSafe } = useGSAP({ scope: root });

  const place = contextSafe((e: React.PointerEvent) => {
    const host = e.currentTarget as HTMLElement;
    const b = host.getBoundingClientRect();
    const x = e.clientX - b.left;
    const y = e.clientY - b.top;
    const l = host.querySelector<HTMLElement>("[data-lens]")!;
    gsap.to(l, { x: x - SIZE / 2, y: y - SIZE / 2, duration: 0.25, ease: "power3.out", overwrite: "auto" });
    l.style.backgroundSize = `${b.width * ZOOM}px ${b.height * ZOOM}px`;
    l.style.backgroundPosition = `${-(x * ZOOM - SIZE / 2)}px ${-(y * ZOOM - SIZE / 2)}px`;
  });
  const show = contextSafe((on: boolean) => {
    gsap.to("[data-lens]", { opacity: on ? 1 : 0, scale: on ? 1 : 0.9, duration: on ? 0.25 : 0.18, ease: "power3.out" });
  });

  const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <div
      ref={root}
      className="relative h-full w-full"
      style={{ touchAction: touchMode ? "none" : undefined }}
      onPointerEnter={(e) => { if (fine()) { place(e); show(true); } }}
      onPointerMove={(e) => { if (fine() || touchMode) place(e); }}
      onPointerLeave={() => { if (fine()) show(false); }}
      onPointerDown={(e) => { if (touchMode) { place(e); show(true); } }}
      onPointerUp={() => { if (touchMode) show(false); }}
      data-loupe
    >
      {children}
      <div
        data-lens
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 rounded-full opacity-0 ring-1 ring-gold-light/70 shadow-[0_0_40px_rgba(232,196,120,0.35)]"
        style={{ width: SIZE, height: SIZE, backgroundImage: `url(${src})`, backgroundRepeat: "no-repeat", backgroundColor: "#0b0b0a" }}
      />
      <button
        type="button"
        onClick={() => { setTouchMode((v) => !v); show(false); }}
        className="absolute bottom-3 right-3 z-20 min-h-11 rounded-full bg-ink/70 px-4 text-xs text-gold-light backdrop-blur [@media(hover:hover)_and_(pointer:fine)]:hidden"
      >
        {touchMode ? "fechar lupa" : "ampliar com o dedo"}
      </button>
    </div>
  );
}
