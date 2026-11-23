import type { Lang } from "./index";

/** Tabela de comparação dos planos do agente de WhatsApp (estilo KambaChat/InovaFluxo: por categorias).
 *  Valores: true = incluído, false = não incluído, "soon" = em breve (em testes), texto = valor. */
export type Cell = boolean | "soon" | string;
export type Channel = "whatsapp" | "instagram" | "messenger" | "site";
export type ChannelState = "on" | "soon" | "off";

export interface PricingText {
  compareTitle: string;
  compareText: string;
  feature: string;
  popular: string;
  soon: string;
  included: string;
  notIncluded: string;
  channelsLabel: string;
  channelNames: Record<Channel, string>;
  /** Canais de cada plano, pela ordem Essencial, Negócio, Empresa. */
  planChannels: Record<Channel, ChannelState>[];
  groups: { name: string; rows: { label: string; values: [Cell, Cell, Cell] }[] }[];
  note: string;
}

const CH: Record<Channel, ChannelState>[] = [
  { whatsapp: "on", instagram: "off", messenger: "off", site: "off" },
  { whatsapp: "on", instagram: "soon", messenger: "soon", site: "off" },
  { whatsapp: "on", instagram: "soon", messenger: "soon", site: "on" },
];

export const pricing: Record<Lang, PricingText> = {
  pt: {
    compareTitle: "Compare os planos em detalhe",
    compareText: "Tudo o que cada plano inclui, linha a linha.",
    feature: "O que inclui",
    popular: "Mais escolhido",
    soon: "em breve",
    included: "Incluído",
    notIncluded: "Não incluído",
    channelsLabel: "Canais",
    channelNames: { whatsapp: "WhatsApp", instagram: "Instagram", messenger: "Messenger (Facebook)", site: "Chat no site" },
    planChannels: CH,
    groups: [
      { name: "Canais", rows: [
        { label: "WhatsApp, pela API oficial", values: ["1 número", "1 número", "Vários números"] },
        { label: "Instagram (mensagens directas)", values: [false, "soon", "soon"] },
        { label: "Messenger (Facebook)", values: [false, "soon", "soon"] },
        { label: "Assistente no seu site", values: [false, false, true] },
      ] },
      { name: "Atendimento com IA", rows: [
        { label: "Conversas por mês", values: ["Até 500", "Até 1.000", "À medida"] },
        { label: "Agentes", values: ["1", "2", "Vários"] },
        { label: "Português de Angola, inglês e francês", values: [true, true, true] },
        { label: "Responde a notas de voz", values: [false, true, true] },
        { label: "Passa para uma pessoa, com resumo", values: [true, true, true] },
      ] },
      { name: "Agenda e vendas", rows: [
        { label: "Marcações na agenda", values: [true, true, true] },
        { label: "Lembretes automáticos (24 h e 2 h antes)", values: [true, true, true] },
        { label: "Reservas e encomendas", values: [false, true, true] },
        { label: "Catálogo de produtos com fotos", values: [false, true, true] },
      ] },
      { name: "Equipa e gestão", rows: [
        { label: "Acesso para a equipa", values: [false, true, true] },
        { label: "Acompanhamento mensal do agente", values: [true, true, true] },
        { label: "Relatórios", values: ["Resumo mensal", "Resumo mensal", "À medida"] },
        { label: "Ligação aos seus sistemas", values: [false, false, true] },
        { label: "Gestor de conta", values: [false, false, true] },
      ] },
      { name: "Suporte e condições", rows: [
        { label: "Suporte", values: ["WhatsApp, dias úteis", "Prioritário", "Dedicado"] },
        { label: "Conversas extra", values: ["+250 por 7.500 Kz", "+250 por 7.500 Kz", "À medida"] },
        { label: "Taxa de instalação", values: ["Sem taxa", "Sem taxa", "À medida"] },
        { label: "Fidelização", values: ["Não", "Não", "Na proposta"] },
        { label: "Plano anual: paga 10 meses, usa 12", values: [true, true, true] },
        { label: "Mensagens cobradas pela Meta", values: ["À parte, ao custo", "À parte, ao custo", "À parte, ao custo"] },
      ] },
    ],
    note: "Instagram e Messenger estão em testes e chegam em breve aos planos Negócio e Empresa, sem custo extra. Uma conversa é o atendimento de um cliente num dia.",
  },
  en: {
    compareTitle: "Compare plans in detail",
    compareText: "Everything each plan includes, line by line.",
    feature: "What's included",
    popular: "Most popular",
    soon: "coming soon",
    included: "Included",
    notIncluded: "Not included",
    channelsLabel: "Channels",
    channelNames: { whatsapp: "WhatsApp", instagram: "Instagram", messenger: "Messenger (Facebook)", site: "Website chat" },
    planChannels: CH,
    groups: [
      { name: "Channels", rows: [
        { label: "WhatsApp, via the official API", values: ["1 number", "1 number", "Several numbers"] },
        { label: "Instagram (direct messages)", values: [false, "soon", "soon"] },
        { label: "Messenger (Facebook)", values: [false, "soon", "soon"] },
        { label: "Assistant on your website", values: [false, false, true] },
      ] },
      { name: "AI customer service", rows: [
        { label: "Conversations per month", values: ["Up to 500", "Up to 1,000", "Tailored"] },
        { label: "Agents", values: ["1", "2", "Several"] },
        { label: "Angolan Portuguese, English and French", values: [true, true, true] },
        { label: "Replies to voice notes", values: [false, true, true] },
        { label: "Hands over to a person, with a summary", values: [true, true, true] },
      ] },
      { name: "Calendar and sales", rows: [
        { label: "Calendar bookings", values: [true, true, true] },
        { label: "Automatic reminders (24 h and 2 h before)", values: [true, true, true] },
        { label: "Reservations and orders", values: [false, true, true] },
        { label: "Product catalogue with photos", values: [false, true, true] },
      ] },
      { name: "Team and management", rows: [
        { label: "Team access", values: [false, true, true] },
        { label: "Monthly agent review", values: [true, true, true] },
        { label: "Reports", values: ["Monthly summary", "Monthly summary", "Tailored"] },
        { label: "Connection to your systems", values: [false, false, true] },
        { label: "Account manager", values: [false, false, true] },
      ] },
      { name: "Support and terms", rows: [
        { label: "Support", values: ["WhatsApp, business days", "Priority", "Dedicated"] },
        { label: "Extra conversations", values: ["+250 for 7,500 Kz", "+250 for 7,500 Kz", "Tailored"] },
        { label: "Setup fee", values: ["No fee", "No fee", "Tailored"] },
        { label: "Lock-in", values: ["No", "No", "In the proposal"] },
        { label: "Annual plan: pay 10 months, use 12", values: [true, true, true] },
        { label: "Messages charged by Meta", values: ["Separate, at cost", "Separate, at cost", "Separate, at cost"] },
      ] },
    ],
    note: "Instagram and Messenger are in testing and will soon be added to the Business and Enterprise plans at no extra cost. A conversation is one customer served in one day.",
  },
  fr: {
    compareTitle: "Comparez les formules en détail",
    compareText: "Tout ce que comprend chaque formule, ligne par ligne.",
    feature: "Ce qui est inclus",
    popular: "La plus choisie",
    soon: "bientôt",
    included: "Inclus",
    notIncluded: "Non inclus",
    channelsLabel: "Canaux",
    channelNames: { whatsapp: "WhatsApp", instagram: "Instagram", messenger: "Messenger (Facebook)", site: "Chat sur le site" },
    planChannels: CH,
    groups: [
      { name: "Canaux", rows: [
        { label: "WhatsApp, via l'API officielle", values: ["1 numéro", "1 numéro", "Plusieurs numéros"] },
        { label: "Instagram (messages directs)", values: [false, "soon", "soon"] },
        { label: "Messenger (Facebook)", values: [false, "soon", "soon"] },
        { label: "Assistant sur votre site", values: [false, false, true] },
      ] },
      { name: "Service client par IA", rows: [
        { label: "Conversations par mois", values: ["Jusqu'à 500", "Jusqu'à 1 000", "Sur mesure"] },
        { label: "Agents", values: ["1", "2", "Plusieurs"] },
        { label: "Portugais d'Angola, anglais et français", values: [true, true, true] },
        { label: "Répond aux notes vocales", values: [false, true, true] },
        { label: "Passe la main à une personne, avec résumé", values: [true, true, true] },
      ] },
      { name: "Agenda et ventes", rows: [
        { label: "Rendez-vous dans l'agenda", values: [true, true, true] },
        { label: "Rappels automatiques (24 h et 2 h avant)", values: [true, true, true] },
        { label: "Réservations et commandes", values: [false, true, true] },
        { label: "Catalogue de produits avec photos", values: [false, true, true] },
      ] },
      { name: "Équipe et gestion", rows: [
        { label: "Accès pour l'équipe", values: [false, true, true] },
        { label: "Suivi mensuel de l'agent", values: [true, true, true] },
        { label: "Rapports", values: ["Résumé mensuel", "Résumé mensuel", "Sur mesure"] },
        { label: "Liaison avec vos systèmes", values: [false, false, true] },
        { label: "Chargé de compte", values: [false, false, true] },
      ] },
      { name: "Support et conditions", rows: [
        { label: "Support", values: ["WhatsApp, jours ouvrés", "Prioritaire", "Dédié"] },
        { label: "Conversations supplémentaires", values: ["+250 pour 7 500 Kz", "+250 pour 7 500 Kz", "Sur mesure"] },
        { label: "Frais d'installation", values: ["Aucun", "Aucun", "Sur mesure"] },
        { label: "Engagement", values: ["Non", "Non", "Dans la proposition"] },
        { label: "Formule annuelle : 10 mois payés, 12 utilisés", values: [true, true, true] },
        { label: "Messages facturés par Meta", values: ["À part, au coût", "À part, au coût", "À part, au coût"] },
      ] },
    ],
    note: "Instagram et Messenger sont en test et arriveront bientôt dans les formules Affaires et Entreprise, sans surcoût. Une conversation correspond à un client servi dans une journée.",
  },
};
