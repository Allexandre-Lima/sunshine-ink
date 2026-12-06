import type { Project } from "./types";
import { projects } from "./projects";

/**
 * Camada de conteúdo isolada. Na prévia lê arquivos locais;
 * se o contrato prever painel, só estas funções passam a ler do Sanity.
 */
export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return projects.find((p) => p.slug === slug);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const order = ["polvo-perna", "costas-las-vegas", "braco-pet-homenagens", "gueixa-hannya", "costas-maior-projeto-leao", "old-school-cobertura", "sereia-fine-line"];
  return projects.filter((p) => p.featured).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}
