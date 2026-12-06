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
