import { Hero } from "@/components/hero/hero";
import { Chapters } from "@/components/chapters/chapters";
import { getFeaturedProjects } from "@/content";

export default async function Home() {
  const featured = await getFeaturedProjects();
  return (
    <main>
      <Hero image="/work/costas-relogio-leao.jpg" imageAlt="Costas fechadas com relógio, leão e rosas em realismo" />
      <section data-chapter="light" className="grid min-h-[70svh] place-items-center px-6">
        <p className="max-w-xl text-center font-serif text-[clamp(1.5rem,3vw,2.5rem)] italic leading-tight">
          manifesto (próxima etapa)
        </p>
      </section>
      <Chapters projects={featured} />
      <section data-chapter="light" className="grid min-h-[60svh] place-items-center px-6">
        <p className="font-serif text-2xl italic">como funciona (próxima etapa)</p>
      </section>
    </main>
  );
}
