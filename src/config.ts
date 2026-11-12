/** Número de WhatsApp da Automatize, só dígitos com indicativo (ex.: 244923000000).
 *  Defina VITE_WHATSAPP_NUMBER na Vercel (Settings > Environment Variables). */
export const WHATSAPP_NUMBER: string = (import.meta.env.VITE_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export function whatsappLink(message: string): string {
  if (!WHATSAPP_NUMBER) return "#contacto";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Site completo ou só o essencial (menu, topo, setores e rodapé).
 *  Para mostrar tudo, defina VITE_FULL_SITE=1 na Vercel. */
export const FULL_SITE: boolean = import.meta.env.VITE_FULL_SITE === "1";
