export type Category = "realismo" | "blackwork" | "fechamentos" | "homenagens" | "coberturas" | "delicadas";

export type Project = {
  slug: string;
  artist: "leticia" | "luisa";
  title: string;
  /** a história do cliente, na voz da Leticia */
  story: string;
  categories: Category[];
  bodyPart: string;
  sessions?: string;
  /** aparece nos capítulos da home */
  featured?: boolean;
  images: { src: string; alt: string; kind: "rascunho" | "resultado" | "cicatrizada" | "processo" }[];
};
