/** Número de WhatsApp da Automatize, só dígitos com indicativo (ex.: 244923000000).
 *  Defina VITE_WHATSAPP_NUMBER na Vercel (Settings > Environment Variables). */
export const WHATSAPP_NUMBER: string = (import.meta.env.VITE_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export function whatsappLink(message: string): string {
  if (!WHATSAPP_NUMBER) return "#contacto";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Redes sociais da Automatize. Defina VITE_INSTAGRAM_URL, VITE_FACEBOOK_URL, VITE_LINKEDIN_URL e VITE_TIKTOK_URL na Vercel.
 *  As que não tiverem endereço aparecem como ícone inativo. */
export const SOCIAL_LINKS: { name: string; label: string; url: string }[] = [
  { name: "instagram", label: "Instagram", url: import.meta.env.VITE_INSTAGRAM_URL ?? "" },
  { name: "facebook", label: "Facebook", url: import.meta.env.VITE_FACEBOOK_URL ?? "" },
  { name: "linkedin", label: "LinkedIn", url: import.meta.env.VITE_LINKEDIN_URL ?? "" },
  { name: "tiktok", label: "TikTok", url: import.meta.env.VITE_TIKTOK_URL ?? "" },
];

/** Dados legais da empresa, mostrados na Política de Privacidade e nos Termos de Uso.
 *  Defina na Vercel quando a empresa estiver registada: VITE_LEGAL_NAME, VITE_LEGAL_NIF,
 *  VITE_LEGAL_ADDRESS e VITE_CONTACT_EMAIL. Sem eles aparece só "Automatize · Luanda, Angola". */
export const COMPANY = {
  name: (import.meta.env.VITE_LEGAL_NAME ?? "").trim() || "Automatize",
  nif: (import.meta.env.VITE_LEGAL_NIF ?? "").trim(),
  address: (import.meta.env.VITE_LEGAL_ADDRESS ?? "").trim() || "Luanda, Angola",
  email: (import.meta.env.VITE_CONTACT_EMAIL ?? "").trim(),
};

/** Foto do assistente do site. Por agora o logótipo; para trocar, ponha a foto em
 *  public/img/assistente.webp e mude este caminho (ou defina VITE_ASSISTANT_AVATAR). */
export const ASSISTANT_AVATAR: string = (import.meta.env.VITE_ASSISTANT_AVATAR ?? "").trim() || "/brand/automatize-simbolo-lima.svg";

/** Câmbio de referência para mostrar os preços em dólares (Kz por 1 USD).
 *  Fonte: Modelo de Negócio, 13/11/2026. Actualize aqui ou em VITE_USD_RATE. A facturação é sempre em kwanzas. */
export const USD_RATE: number = Number(import.meta.env.VITE_USD_RATE) || 913;

/** Messenger da página de Facebook (ex.: https://m.me/automatize.ao). Defina VITE_MESSENGER_URL; sem ele usa a página de Facebook. */
export const MESSENGER_URL: string = (import.meta.env.VITE_MESSENGER_URL ?? "").trim() || (import.meta.env.VITE_FACEBOOK_URL ?? "").trim();
