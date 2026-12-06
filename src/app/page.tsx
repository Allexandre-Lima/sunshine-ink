import { SunHero } from "@/components/sun/sun-hero";
import { SunDivider } from "@/components/sun/sun-divider";
import { Studio } from "@/components/studio/studio";
import { ArtistsSplit } from "@/components/artists/artists-split";
import { CareGuide } from "@/components/care/care-guide";
import { Faq } from "@/components/care/faq";
import { Mosaic } from "@/components/mosaic/mosaic";
import { Testimonials } from "@/components/sections/testimonials";
import { Process } from "@/components/sections/process";
import { Quote } from "@/components/sections/quote";
import { Footer } from "@/components/sections/footer";
import { getFeaturedProjects, getProjects } from "@/content";

export default async function Home() {
  const featured = await getFeaturedProjects();
  const all = await getProjects();
  // destaques primeiro, depois o resto, sem repetir
  const wall = [...featured, ...all.filter((p) => !featured.some((f) => f.slug === p.slug))];
  return (
    <>
      <main>
        <SunHero image="/work/costas-relogio-leao.jpg" />
        <Studio projectCount={all.length} />
        <SunDivider />
        <ArtistsSplit />
        <SunDivider />
        <Mosaic projects={wall} />
        <SunDivider />
        <Process />
        <SunDivider />
        <CareGuide />
        <SunDivider />
        <Testimonials />
        <SunDivider />
        <Faq />
        <SunDivider />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
