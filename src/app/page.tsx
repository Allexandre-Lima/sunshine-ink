import { Hero } from "@/components/hero/hero";

export default function Home() {
  return (
    <main>
      <Hero image="/work/costas-relogio-leao.jpg" imageAlt="Costas fechadas com relógio, leão e rosas em realismo" />
      <section data-chapter="light" className="grid min-h-svh place-items-center px-6">
        <p className="max-w-xl text-center font-serif text-[clamp(1.5rem,3vw,2.5rem)] italic leading-tight">
          próximo capítulo: o manifesto
        </p>
      </section>
    </main>
  );
}
