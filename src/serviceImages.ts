import type { Lang } from "./i18n";

/** Foto de cada serviço (ficheiros em public/img, 640 e 1200 px) e o texto alternativo. */
export const SERVICE_IMAGES: Record<string, { img: string; alt: Record<Lang, string> }> = {
  whatsapp: {
    img: "lembrete-mulher-telemovel",
    alt: { pt: "Jovem sorridente a ler uma mensagem no telemóvel", en: "Smiling young woman reading a message on her phone", fr: "Jeune femme souriante lisant un message sur son téléphone" },
  },
  "agentes-de-voz": {
    img: "empresa-escritorio",
    alt: { pt: "Profissional a falar ao telefone no escritório", en: "Professional talking on the phone in an office", fr: "Professionnel au téléphone dans un bureau" },
  },
  "assistente-pessoal": {
    img: "hero-mulher-amarelo",
    alt: { pt: "Empresária sorridente com um tablet na mão", en: "Smiling businesswoman holding a tablet", fr: "Femme d'affaires souriante tenant une tablette" },
  },
  "sites-profissionais": {
    img: "pme-loja-balcao",
    alt: { pt: "Comerciante sorridente ao balcão da sua loja", en: "Smiling shop owner at her counter", fr: "Commerçante souriante au comptoir de sa boutique" },
  },
  "aplicacoes-web": {
    img: "profissional-portatil",
    alt: { pt: "Profissional a trabalhar numa aplicação no portátil", en: "Professional working on an app on a laptop", fr: "Professionnelle travaillant sur une application sur son ordinateur portable" },
  },
  "api-de-voz": {
    img: "cliente-sorriso",
    alt: { pt: "Jovem a sorrir com o telemóvel na mão", en: "Young woman smiling with her phone in hand", fr: "Jeune femme souriante, téléphone à la main" },
  },
};
