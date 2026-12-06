import { Hero } from "@/components/hero/hero";
import { Manifesto } from "@/components/manifesto/manifesto";
import { Chapters } from "@/components/chapters/chapters";
import { getFeaturedProjects } from "@/content";

export default async function Home() {
  const featured = await getFeaturedProjects();
  return (
    <main>
      <Hero image="/work/costas-relogio-leao.jpg" imageAlt="Costas fechadas com relógio, leão e rosas em realismo" />
      <Manifesto />
      <Chapters projects={featured} />
      <section data-chapter="light" className="grid min-h-[60svh] place-items-center px-6">
        <p className="font-serif text-2xl italic">como funciona (próxima etapa)</p>
      </section>
    </main>
  );
}
