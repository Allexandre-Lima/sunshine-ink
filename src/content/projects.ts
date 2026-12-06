import type { Project } from "./types";

/**
 * Trabalhos da Leticia (capas públicas do Instagram, só para a prévia).
 * Histórias: apenas o que ela mesma escreveu nas legendas. O que falta fica
 * marcado como `story: ""` para preencher com ela, nada inventado.
 */
export const projects: Project[] = [
  {
    slug: "polvo-perna",
    featured: true,
    title: "Polvo",
    story:
      "Polvo significa inteligência, flexibilidade e adaptação. Coragem foi fechar o joelho e a canela de uma vez só.",
    categories: ["realismo", "fechamentos"],
    bodyPart: "Joelho e canela",
    images: [{ src: "/work/polvo-perna.jpg", alt: "Polvo em realismo preto e cinza fechando joelho e canela", kind: "resultado" }],
  },
  {
    slug: "costas-relogio-leao",
    title: "Relógio e leão",
    story: "Um fechamento de costas que ela conseguiu fazer em 72 horas.",
    categories: ["realismo", "fechamentos"],
    bodyPart: "Costas inteiras",
    sessions: "72 horas",
    images: [{ src: "/work/costas-relogio-leao.jpg", alt: "Costas fechadas com relógio quebrado, leão e rosas em realismo", kind: "resultado" }],
  },
  {
    slug: "costas-las-vegas",
    featured: true,
    title: "Las Vegas",
    story: "O cliente queria colocar Las Vegas inteira num fechamento de costas. No final deu tudo certo.",
    categories: ["realismo", "blackwork", "fechamentos"],
    bodyPart: "Costas inteiras",
    images: [{ src: "/work/costas-las-vegas.jpg", alt: "Costas com Estátua da Liberdade, letreiro de Las Vegas, roda-gigante e carro antigo", kind: "resultado" }],
  },
  {
    slug: "braco-pet-homenagens",
    featured: true,
    title: "Família no braço",
    story: "Retrato de pet, o olho da namorada e homenagens para a família, juntos em um projeto.",
    categories: ["realismo", "homenagens"],
    bodyPart: "Braço inteiro",
    images: [
      { src: "/work/braco-pet-homenagens.jpg", alt: "Braço com retrato de husky, olho e elementos geométricos", kind: "resultado" },
      { src: "/work/rascunho-tablet.jpg", alt: "Rascunho do projeto no tablet", kind: "rascunho" },
    ],
  },
  {
    slug: "costas-maior-projeto-leao",
    featured: true,
    title: "O maior projeto",
    story: "O maior projeto que ela fez até agora.",
    categories: ["realismo", "fechamentos"],
    bodyPart: "Costas e lateral",
    images: [{ src: "/work/costas-maior-projeto-leao.jpg", alt: "Leão em realismo com flores cobrindo costas e lateral", kind: "resultado" }],
  },
  {
    slug: "old-school-cobertura",
    featured: true,
    title: "Born to lose",
    story: "Old school preto e vermelho que nasceu de uma cobertura. Consegue achar onde foi coberto?",
    categories: ["coberturas"],
    bodyPart: "Antebraço",
    images: [{ src: "/work/old-school-cobertura.jpg", alt: "Antebraço com rosa dos ventos, faixas e flores vermelhas em old school", kind: "resultado" }],
  },
  {
    slug: "gueixa-hannya",
    featured: true,
    title: "Gueixa e hannya",
    story: "",
    categories: ["realismo", "blackwork"],
    bodyPart: "Antebraço",
    images: [{ src: "/work/gueixa-hannya.jpg", alt: "Rosto feminino com lágrimas e máscara hannya em realismo", kind: "resultado" }],
  },
  {
    slug: "rosto-mascaras",
    title: "Sorria agora, chore depois",
    story: "",
    categories: ["realismo"],
    bodyPart: "Antebraço",
    images: [{ src: "/work/rosto-mascaras.jpg", alt: "Rosto feminino com máscaras de teatro em realismo", kind: "resultado" }],
  },
  {
    slug: "retrato-isis",
    title: "Retrato",
    story: "",
    categories: ["realismo", "homenagens"],
    bodyPart: "Peito",
    images: [{ src: "/work/retrato-isis.jpg", alt: "Retrato de bebê em realismo com nome escrito", kind: "resultado" }],
  },
  {
    slug: "girassois-passaro",
    title: "Girassóis",
    story: "",
    categories: ["delicadas"],
    bodyPart: "Ombro",
    images: [{ src: "/work/girassois-passaro.jpg", alt: "Girassóis, galhos e passarinho em traço fino no ombro", kind: "resultado" }],
  },
  {
    slug: "sereia-fine-line",
    featured: true,
    title: "Sereia",
    story: "Fine line cheio de detalhes.",
    categories: ["delicadas"],
    bodyPart: "Braço",
    images: [{ src: "/work/sereia-fine-line.jpg", alt: "Sereia em fine line no braço", kind: "resultado" }],
  },
  {
    slug: "onca-felina",
    title: "Felina",
    story: "Tattoo com vibe de mulher felina.",
    categories: ["delicadas"],
    bodyPart: "Perna",
    images: [
      { src: "/work/onca-felina-1949.jpg", alt: "Onça caminhando com a data 1949", kind: "resultado" },
      { src: "/work/onca-braco.jpg", alt: "Onça em traço fino no braço", kind: "resultado" },
    ],
  },
  {
    slug: "lettering-nuca",
    title: "Lettering",
    story: "",
    categories: ["blackwork"],
    bodyPart: "Nuca e costas",
    images: [{ src: "/work/lettering-nuca.jpg", alt: "Lettering gótico com a palavra Sorte na nuca e nas costas", kind: "resultado" }],
  },
];
