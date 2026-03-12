import { Product, SkinType } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Base líquida Dermacol 24h Control",
    brand: "Dermacol",
    category: "makeup",
    description: "Base líquida Dermacol 24h Control com coenzima Q10\nR$ 109,52",
    image: "/src/assets/images/base.png",
    price: "R$ 109,52"
  },
  {
    id: "2",
    name: "Batom Velvet Rose",
    brand: "LuxeLips",
    category: "makeup",
    description: "Batom Velvet Rose",
    image: "/src/assets/images/batom.png",
    price: "R$ 45,00"
  },
  {
    id: "3",
    name: "Sérum Hidratante Iluminador",
    brand: "Skindrops",
    category: "skincare",
    description: "Sérum Hidratante Iluminador | Skindrops Glow - 30 ml\nPreço regular R$ 229,00",
    image: "/src/assets/images/serum.png",
    price: "R$ 229,00"
  },
  {
    id: "4",
    name: "Protetor Solar Stick Tonalizante FPS 80",
    brand: "SunShield",
    category: "skincare",
    description:
      "Protetor Solar Stick Tonalizante FPS 80 - Ivory - 17g\nAlta cobertura\nReduz manchas e rugas\nHidrata\nÁcido Hialurônico\nR$ 149,00",
    image: "/src/assets/images/protetor.png",
    price: "R$ 149,00"
  },
  {
    id: "5",
    name: "Paleta de Sombras Shine",
    brand: "Mari Maria",
    category: "makeup",
    description:
      "Paleta de Sombras - Shine | Mari Maria Makeup\nPaleta de Sombras e Olhos\nR$ 99,90",
    image: "/src/assets/images/paleta.png",
    price: "R$ 99,90"
  },
  {
    id: "6",
    name: "KIT ESSENCIAL",
    brand: "Principia",
    category: "skincare",
    description:
      "KIT ESSENCIAL GL-02+ CH + VC + PS\nR$ 196,00",
    image: "/src/assets/images/limpeza.png",
    price: "R$ 196,00"
  }
];

export const SKIN_TYPES: SkinType[] = [
  {
    id: "oily",
    name: "Pele Oleosa",
    description: "Caracterizada pelo excesso de brilho e poros dilatados.",
    characteristics: [
      "Brilho excessivo",
      "Poros visíveis",
      "Tendência a acne",
      "Textura mais espessa"
    ],
    tips: [
      "Use produtos oil-free",
      "Lave o rosto 2x ao dia",
      "Não pule o hidratante (use gel)",
      "Use protetor solar toque seco"
    ],
    image: "/src/assets/images/oily.png"
  },
  {
    id: "dry",
    name: "Pele Seca",
    description: "Falta de hidratação e óleos naturais, podendo descamar.",
    characteristics: [
      "Sensação de repuxamento",
      "Descamação leve",
      "Opacidade",
      "Linhas finas visíveis"
    ],
    tips: [
      "Use hidratantes densos",
      "Evite banhos muito quentes",
      "Use óleos faciais",
      "Limpeza suave com leites ou óleos"
    ],
    image: "/src/assets/images/dry.png"
  },
  {
    id: "combination",
    name: "Pele Mista",
    description: "Oleosidade na zona T (testa, nariz, queixo) e seca nas bochechas.",
    characteristics: [
      "Zona T brilhante",
      "Bochechas secas ou normais",
      "Poros dilatados no nariz"
    ],
    tips: [
      "Hidratação equilibrada",
      "Tratamento localizado",
      "Limpeza suave",
      "Multimasking"
    ],
    image: "/src/assets/images/combination.png"
  },
  {
    id: "sensitive",
    name: "Pele Sensível",
    description: "Reage facilmente a estímulos externos e produtos.",
    characteristics: [
      "Vermelhidão frequente",
      "Coceira ou ardor",
      "Reação a fragrâncias",
      "Fina e delicada"
    ],
    tips: [
      "Produtos hipoalergênicos",
      "Sem fragrâncias ou álcool",
      "Água termal é aliada",
      "Teste sempre antes de usar"
    ],
    image: "/src/assets/images/sensitive.png"
  }
];