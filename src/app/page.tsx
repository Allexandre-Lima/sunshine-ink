import { SunHero } from "@/components/sun/sun-hero";
import { SunDivider } from "@/components/sun/sun-divider";
import { Studio } from "@/components/studio/studio";
import { ArtistsSplit } from "@/components/artists/artists-split";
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
        <SunHero image="/work/leticia-estudio-retrato.jpg" />
        <Studio />
        <SunDivider />
        <ArtistsSplit />
        <SunDivider />
        <Chapters projects={featured} />
        <SunDivider />
        <Process />
        <SunDivider />
        <Testimonials />
        <SunDivider />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
