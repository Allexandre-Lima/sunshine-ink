import type { Metadata } from "next";
import { getProjects } from "@/content";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = { title: "Todos os trabalhos · Sunshine Ink" };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <main data-chapter="dark" className="min-h-svh pt-20">
        <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-8 md:px-10">
          <h1 className="font-display text-[clamp(2.5rem,7vw,7rem)] font-light leading-[0.9] tracking-tight">Todos os trabalhos</h1>
          <ProjectsGrid projects={projects} />
        </div>
      </main>
      <Footer />
    </>
  );
}
