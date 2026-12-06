"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { faqs } from "@/content/care";

export function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-faq]", { opacity: 0, y: 24, duration: 0.7, ease: "power3.out", stagger: 0.06, scrollTrigger: { trigger: "[data-faq-list]", start: "top 80%" } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="duvidas" data-chapter="dark" className="px-5 py-24 md:px-10 lg:py-32" aria-labelledby="duvidas-titulo">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <p className="label">antes de agendar</p>
          <h2 id="duvidas-titulo" className="mt-4 font-display text-[clamp(2.25rem,5vw,5rem)] font-light leading-[0.95]">
            Dúvidas <em className="text-gold-light">frequentes</em>
          </h2>
        </div>
        <ul data-faq-list className="border-t border-bone/12">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-faq className="relative border-b border-bone/12">
                <span aria-hidden className={`absolute -left-4 top-4 bottom-4 w-px origin-top bg-gradient-to-b from-gold-light to-transparent shadow-[0_0_12px_rgba(232,196,120,0.6)] transition-transform duration-300 ease-[var(--ease-out)] ${isOpen ? "scale-y-100" : "scale-y-0"}`} />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className={`font-display text-[clamp(1.4rem,2.2vw,2rem)] font-light leading-tight transition-colors duration-200 ${isOpen ? "text-gold-light" : ""}`}>{f.q}</span>
                  {/* raio que gira e vira "x" ao abrir */}
                  <span aria-hidden className={`relative size-5 shrink-0 text-gold transition-transform duration-300 ease-[var(--ease-out)] ${isOpen ? "rotate-45" : ""}`}>
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                  </span>
                </button>
                <div id={`faq-${i}`} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="overflow-hidden pr-10 leading-relaxed text-bone/75">
                    <span className="block pb-6">{f.a}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
