"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { careStages } from "@/content/care";

/** Guia de cicatrização: o sol percorre o horizonte (dia 1 até 30+) enquanto a rolagem avança. */
export function CareGuide() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const stages = gsap.utils.toArray<HTMLElement>("[data-stage]");
        const marks = gsap.utils.toArray<HTMLElement>("[data-mark]");
        gsap.set(stages.slice(1), { autoAlpha: 0, y: 40 });
        const n = stages.length;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: "[data-care-stage]", start: "top top", end: `+=${n * 90}%`, scrub: 0.8, pin: true },
        });
        // sol nasce na esquerda e cruza o arco do céu
        tl.to("[data-sun-path]", { strokeDashoffset: 0, duration: n }, 0);
        const path = root.current!.querySelector<SVGPathElement>("[data-sun-path]")!;
        const len = path.getTotalLength();
        const sun = root.current!.querySelector<SVGGElement>("[data-care-sun]")!;
        const prog = { t: 0 };
        tl.to(prog, {
          t: 1, duration: n,
          onUpdate: () => {
            const pt = path.getPointAtLength(prog.t * len);
            sun.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
          },
        }, 0);
        tl.fromTo("[data-care-warm]", { opacity: 0 }, { opacity: 1, duration: n }, 0);
        tl.to("[data-care-rays]", { rotate: 180, transformOrigin: "50% 50%", duration: n }, 0);
        stages.forEach((s, i) => {
          if (i > 0) {
            tl.to(stages[i - 1], { autoAlpha: 0, y: -40, duration: 0.25, ease: "power2.in" }, i - 0.15)
              .to(s, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power3.out" }, i + 0.05)
              .to(marks[i], { color: "var(--gold-light)", duration: 0.1 }, i)
              .to(marks[i - 1], { color: "rgba(237,232,223,0.35)", duration: 0.1 }, i);
          }
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="cuidados" data-chapter="dark" aria-labelledby="cuidados-titulo">
      <div data-care-stage className="relative overflow-hidden px-5 py-24 md:px-10 min-[900px]:flex min-[900px]:h-svh min-[900px]:flex-col min-[900px]:justify-center min-[900px]:py-0">
        <div data-care-warm aria-hidden className="pointer-events-none absolute inset-0 opacity-0" style={{ background: "radial-gradient(120% 70% at 50% 100%, rgba(214,128,58,0.22), rgba(150,80,30,0.08) 45%, transparent 75%)" }} />
        <div className="relative mx-auto w-full max-w-[1400px]">
          <p className="label">depois da sessão</p>
          <h2 id="cuidados-titulo" className="mt-4 font-display text-[clamp(2.25rem,5vw,5rem)] font-light leading-[0.95]">
            Guia de <em className="text-gold-light">cicatrização</em>
          </h2>

          {/* arco do sol (desktop) */}
          <svg viewBox="0 0 1200 220" className="mt-6 hidden w-full min-[900px]:block" aria-hidden>
            <line x1="0" y1="200" x2="1200" y2="200" stroke="rgba(201,164,90,0.35)" strokeWidth="1" />
            <path data-sun-path d="M 40 200 Q 600 -60 1160 200" fill="none" stroke="url(#arc)" strokeWidth="1" strokeDasharray="1400" strokeDashoffset="1400" />
            <defs>
              <linearGradient id="arc" x1="0" x2="1"><stop offset="0" stopColor="#c9a45a" stopOpacity="0.2" /><stop offset="1" stopColor="#f3dc9a" /></linearGradient>
              <radialGradient id="care-core"><stop offset="0" stopColor="#fff3cf" /><stop offset="0.5" stopColor="#d9b56a" stopOpacity="0.8" /><stop offset="1" stopColor="#d9b56a" stopOpacity="0" /></radialGradient>
            </defs>
            <g data-care-sun transform="translate(40 200)">
              <circle r="34" fill="url(#care-core)" />
              <g data-care-rays>
                {Array.from({ length: 16 }, (_, i) => {
                  const a = (i / 16) * Math.PI * 2;
                  const r2 = i % 2 ? 30 : 40;
                  return <line key={i} x1={Math.cos(a) * 16} y1={Math.sin(a) * 16} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} stroke="#e8c478" strokeWidth="1" strokeLinecap="round" />;
                })}
              </g>
            </g>
          </svg>

          <ol className="mt-2 hidden grid-cols-4 min-[900px]:grid" aria-hidden>
            {careStages.map((s, i) => (
              <li key={s.when} data-mark className={`font-mono text-[11px] uppercase tracking-[0.3em] ${i === 0 ? "text-gold-light" : "text-bone/35"}`}>{s.when}</li>
            ))}
          </ol>

          <div className="relative mt-10 grid gap-12 min-[900px]:mt-12 min-[900px]:block min-[900px]:h-[240px]">
            {careStages.map((s) => (
              <article key={s.when} data-stage className="min-[900px]:absolute min-[900px]:inset-0 min-[900px]:grid min-[900px]:grid-cols-[1fr_1.4fr] min-[900px]:gap-16">
                <div>
                  <p className="label min-[900px]:hidden">{s.when}</p>
                  <h3 className="mt-2 font-display text-[clamp(2rem,3.4vw,3.25rem)] font-light italic leading-none">{s.title}</h3>
                </div>
                <ul className="mt-5 grid gap-3 min-[900px]:mt-0">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-3 leading-relaxed text-bone/80">
                      <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-10 text-xs text-bone/45">Siga sempre as orientações da sua artista: cada pele e cada projeto têm seu tempo.</p>
        </div>
      </div>
    </section>
  );
}
