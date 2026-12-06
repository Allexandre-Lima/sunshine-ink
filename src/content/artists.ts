// Artistas do estúdio. Textos da Luisa ainda são provisórios (vindos dos posts do estúdio) até ela validar.
export type Artist = {
  slug: "leticia" | "luisa";
  name: string;
  styles: string;
  instagram?: string;
  portrait?: string;
  works: { src: string; alt: string }[];
};

export const artists: Artist[] = [
  {
    slug: "leticia",
    name: "Leticia Cardoso",
    styles: "Realismo e blackwork",
    instagram: "https://www.instagram.com/leticiacardoso.tattoo/",
    portrait: "/work/costas-maior-projeto-leao.jpg",
    works: [
      { src: "/work/costas-relogio-leao.jpg", alt: "Costas com relógio e leão" },
      { src: "/work/gueixa-hannya.jpg", alt: "Gueixa e máscara hannya" },
      { src: "/work/polvo-perna.jpg", alt: "Polvo na perna" },
    ],
  },
  {
    slug: "luisa",
    name: "Luisa",
    styles: "Fine line e floral",
    works: [],
  },
];
