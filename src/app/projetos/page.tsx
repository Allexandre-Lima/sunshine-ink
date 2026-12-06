import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/content";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = { title: "Todos os trabalhos · Sunshine Ink" };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <main data-chapter="dark" className="min-h-svh">
        <nav className="flex items-center justify-between px-5 py-5 text-xs md:px-10">
          <Link href="/" className="text-bone/70 hover:text-bone">← Sunshine Ink</Link>
          <Link href="/#orcamento" className="text-gold-light">orçamento</Link>
        </nav>
        <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-8 md:px-10">
          <h1 className="font-display text-[clamp(2.5rem,7vw,7rem)] font-light leading-[0.9] tracking-tight">Todos os trabalhos</h1>
          <ProjectsGrid projects={projects} />
        </div>
      </main>
      <Footer />
    </>
  );
}
