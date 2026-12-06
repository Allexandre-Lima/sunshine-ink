"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Transição entre páginas: um feixe dourado cruza a tela; se o link tem foto, ela cresce até cobrir a tela
 *  e a página nova nasce por baixo dela. */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const layer = useRef<HTMLDivElement>(null);
  const beam = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      const href = url.pathname + url.search + url.hash;
      if (reduce) { router.push(href); return; }

      const img = a.querySelector<HTMLImageElement>("img") ?? (a.closest("[data-tile]")?.querySelector("img") as HTMLImageElement | null);
      const tl = gsap.timeline({ onComplete: () => router.push(href) });
      gsap.set(layer.current, { autoAlpha: 1 });
      if (img) {
        const r = img.getBoundingClientRect();
        const clone = document.createElement("img");
        clone.src = img.currentSrc || img.src;
        clone.alt = "";
        clone.dataset.ptClone = "";
        Object.assign(clone.style, { position: "absolute", objectFit: "cover", left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: "2px" });
        layer.current!.appendChild(clone);
        tl.fromTo(beam.current, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power3.inOut" }, 0)
          .to(clone, { left: 0, top: 0, width: innerWidth, height: innerHeight, borderRadius: 0, duration: 0.75, ease: "expo.inOut" }, 0);
      } else {
        tl.fromTo(beam.current, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power3.inOut" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // página nova montada: rola ao topo (ou à âncora) e a cortina sai
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const hash = location.hash;
    if (hash) setTimeout(() => lenis?.scrollTo(hash, { immediate: true }), 60);
    else lenis?.scrollTo(0, { immediate: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
    const clone = layer.current?.querySelector("[data-pt-clone]");
    const tl = gsap.timeline({
      delay: 0.1,
      onComplete: () => {
        clone?.remove();
        gsap.set(layer.current, { autoAlpha: 0 });
        busy.current = false;
      },
    });
    if (clone) tl.to(clone, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "expo.inOut" }, 0);
    tl.to(beam.current, { clipPath: "inset(0% 0% 0% 100%)", duration: 0.6, ease: "power3.inOut" }, clone ? 0.15 : 0);
  }, [pathname, lenis]);

  return (
    <div ref={layer} aria-hidden className="pointer-events-none invisible fixed inset-0 z-[90] opacity-0">
      <div
        ref={beam}
        className="absolute inset-0"
        style={{ clipPath: "inset(0% 100% 0% 0%)", background: "linear-gradient(90deg, #0b0b0a 0%, #0b0b0a 70%, #c9a45a 92%, #f3dc9a 100%)" }}
      />
    </div>
  );
}
