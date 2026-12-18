/** Modo reduzido: por agora o site mostra só os agentes de WhatsApp e o Imagine.
 *  Nada foi apagado: as outras páginas continuam no código. Para mostrar tudo outra vez,
 *  defina VITE_FULL_SITE=1 na Vercel (Settings > Environment Variables) e volte a publicar. */
export const FULL_SITE: boolean = import.meta.env.VITE_FULL_SITE === "1";

/** Páginas de produto visíveis no modo reduzido. */
export const VISIBLE_SERVICES = ["whatsapp"];

/** Destino do botão "ver produtos": a página dos agentes de WhatsApp no modo reduzido. */
export const PRODUCTS_PATH = FULL_SITE ? "/produtos" : "/produtos/whatsapp";

/** O caminho (já sem "/" final) tem página visível neste modo? */
export function isVisiblePath(path: string): boolean {
  if (FULL_SITE) return true;
  if (path === "/" || path === "/imagine" || path === "/privacidade" || path === "/termos") return true;
  const m = path.match(/^\/(?:produtos|servicos)\/([a-z0-9-]+)$/);
  return !!m && VISIBLE_SERVICES.includes(m[1]);
}
