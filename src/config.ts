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
