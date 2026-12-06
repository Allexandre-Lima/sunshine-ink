import { Hero } from "@/components/hero/hero";
import { Manifesto } from "@/components/manifesto/manifesto";
import { Chapters } from "@/components/chapters/chapters";
import { Testimonials } from "@/components/sections/testimonials";
import { Process } from "@/components/sections/process";
import { Quote } from "@/components/sections/quote";
import { Footer } from "@/components/sections/footer";
import { getFeaturedProjects } from "@/content";

export default async function Home() {
  const featured = await getFeaturedProjects();
  return (
    <>
      <main>
        <Hero image="/work/costas-relogio-leao.jpg" imageAlt="Costas fechadas com relógio, leão e rosas em realismo" />
        <Manifesto />
        <Chapters projects={featured} />
        <Process />
        <Testimonials />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
