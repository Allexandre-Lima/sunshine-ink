"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Próximo capítulo: ao rolar até o fim, a foto do próximo projeto cresce até a tela inteira e a página segue sozinha. */
export function NextChapter({ slug, title, image }: { slug: string; title: string; image: string }) {
  const root = useRef<HTMLElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let fired = false;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (st) => {
              if (st.progress > 0.985 && st.direction === 1 && !fired) {
                fired = true;
                link.current?.click();
              }
            },
          },
        });
        tl.fromTo("[data-next-photo]", { clipPath: "inset(30% 38% 30% 38% round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut" }, 0)
          .fromTo("[data-next-photo] img", { scale: 1.3 }, { scale: 1, ease: "power2.inOut" }, 0)
          .fromTo("[data-next-ring]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none" }, 0)
          .to("[data-next-title]", { yPercent: -30, opacity: 0, ease: "power1.in", duration: 0.2 }, 0.8);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[220svh] border-t border-bone/12 motion-reduce:h-auto">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-16">
        <div data-next-photo className="absolute inset-0 motion-reduce:hidden" style={{ clipPath: "inset(30% 38% 30% 38% round 6px)" }}>
          <Image src={image} alt="" fill sizes="100vw" className="object-cover brightness-[0.55]" />
        </div>
        <Link ref={link} href={`/projetos/${slug}`} className="relative z-10 flex flex-col items-center gap-4 px-5 text-center">
          <span className="label">próximo capítulo</span>
          <span data-next-title className="font-display text-[clamp(2.5rem,7vw,7rem)] font-light leading-none tracking-tight">{title}</span>
          <span className="flex items-center gap-3 text-xs text-bone/60">
            <svg viewBox="0 0 24 24" className="size-6 -rotate-90" aria-hidden>
              <circle cx="12" cy="12" r="10" fill="none" stroke="rgba(237,232,223,0.15)" strokeWidth="1.5" />
              <circle data-next-ring cx="12" cy="12" r="10" fill="none" stroke="#f3dc9a" strokeWidth="1.5" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
            </svg>
            continue rolando ou toque para abrir
          </span>
        </Link>
      </div>
    </section>
  );
}
