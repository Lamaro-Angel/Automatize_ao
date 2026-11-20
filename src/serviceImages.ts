import type { Lang } from "./i18n";

/**
 * Foto de cada serviço (ficheiros em public/img, 640 e 1200 px), o enquadramento
 * (object-position) e o texto alternativo. Fotos do Unsplash: ver docs/CREDITS.md.
 */
export const SERVICE_IMAGES: Record<string, { img: string; pos: string; alt: Record<Lang, string> }> = {
  whatsapp: {
    img: "servico-whatsapp", pos: "64% 35%",
    alt: { pt: "Jovem a sorrir ao telemóvel enquanto trabalha no portátil", en: "Young woman smiling on the phone while working on her laptop", fr: "Jeune femme souriante au téléphone en travaillant sur son ordinateur" },
  },
  "agentes-de-voz": {
    img: "servico-voz", pos: "50% 6%",
    alt: { pt: "Empresário sorridente a atender uma chamada", en: "Smiling businessman taking a call", fr: "Homme d'affaires souriant prenant un appel" },
  },
  "assistente-pessoal": {
    img: "servico-assistente", pos: "45% 30%",
    alt: { pt: "Jovem com auscultadores, a sorrir, diante de uma parede colorida", en: "Smiling young woman wearing headphones in front of a colourful wall", fr: "Jeune femme souriante avec un casque devant un mur coloré" },
  },
  "sites-profissionais": {
    img: "servico-sites", pos: "62% 40%",
    alt: { pt: "Dois colegas a conversar diante de um portátil com gráficos", en: "Two colleagues talking in front of a laptop showing charts", fr: "Deux collègues discutant devant un ordinateur affichant des graphiques" },
  },
  "aplicacoes-web": {
    img: "servico-apps", pos: "55% 40%",
    alt: { pt: "Empresário a trabalhar no portátil num escritório moderno", en: "Businessman working on a laptop in a modern office", fr: "Homme d'affaires travaillant sur son ordinateur dans un bureau moderne" },
  },
  "api-de-voz": {
    img: "servico-api", pos: "35% 30%",
    alt: { pt: "Jovem com auscultadores junto a um microfone de estúdio", en: "Young man wearing headphones next to a studio microphone", fr: "Jeune homme avec un casque à côté d'un micro de studio" },
  },
};
