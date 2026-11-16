import { validateWaitlist, type WaitlistInput } from "../src/lib/waitlist.js";

/** Função da Vercel: recebe a inscrição e guarda-a no Supabase (tabela `waitlist`).
 *  Precisa de SUPABASE_URL e de SUPABASE_SERVICE_KEY (ou, com a política de inserção da tabela, SUPABASE_PUBLISHABLE_KEY).
 *  Aviso opcional por WhatsApp (Cloud API oficial da Meta) a cada pedido novo:
 *  WHATSAPP_ALERT_TOKEN, WHATSAPP_ALERT_PHONE_ID e, se quiser outro destino, WHATSAPP_ALERT_TO
 *  (por defeito usa VITE_WHATSAPP_NUMBER). Com WHATSAPP_ALERT_TEMPLATE usa um modelo aprovado
 *  (3 variáveis: nome, WhatsApp, negócio); sem ele envia texto simples, que a Meta só entrega
 *  dentro de 24 h depois de o destino ter escrito para o número da Automatize. */
declare const process: { env: Record<string, string | undefined> };
interface Req { method?: string; body?: unknown }
interface Res { status(code: number): Res; json(body: unknown): void; setHeader(k: string, v: string): void }

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }
  let body: WaitlistInput = {};
  try {
    body = (typeof req.body === "string" ? JSON.parse(req.body) : req.body) as WaitlistInput;
  } catch {
    return res.status(400).json({ ok: false, error: "json" });
  }
  const v = validateWaitlist(body ?? {});
  if (!v.ok) {
    // Robôs recebem "ok" para não saberem que foram apanhados.
    if (v.field === "bot") return res.status(200).json({ ok: true });
    return res.status(400).json({ ok: false, error: "invalid", field: v.field });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY ?? process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return res.status(503).json({ ok: false, error: "not_configured" });

  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/waitlist`, {
      method: "POST",
      // As chaves novas (sb_publishable_ / sb_secret_) vão só em "apikey"; só as chaves antigas (JWT) vão também em Authorization.
      headers: { apikey: key, ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}), "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ ...v.data, source: "site" }),
    });
    // 409 = número já inscrito: tratamos como sucesso.
    if (r.ok) await notifyWhatsApp(v.data);
    if (r.ok || r.status === 409) return res.status(200).json({ ok: true });
    return res.status(502).json({ ok: false, error: "storage" });
  } catch {
    return res.status(502).json({ ok: false, error: "storage" });
  }
}

/** Avisa a Automatize por WhatsApp. Nunca falha o pedido: se der erro, só fica no registo da Vercel. */
async function notifyWhatsApp(d: { name: string; phone: string; business: string }) {
  const token = process.env.WHATSAPP_ALERT_TOKEN;
  const phoneId = process.env.WHATSAPP_ALERT_PHONE_ID;
  const to = (process.env.WHATSAPP_ALERT_TO ?? process.env.VITE_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  if (!token || !phoneId || !to) return;
  const template = process.env.WHATSAPP_ALERT_TEMPLATE;
  const clean = (x: string) => x.replace(/[\r\n\t]+/g, " ").slice(0, 60);
  const payload = template
    ? {
        messaging_product: "whatsapp", to, type: "template",
        template: {
          name: template, language: { code: process.env.WHATSAPP_ALERT_LANG ?? "pt_PT" },
          components: [{ type: "body", parameters: [clean(d.name), `+${d.phone}`, clean(d.business)].map((text) => ({ type: "text", text })) }],
        },
      }
    : {
        messaging_product: "whatsapp", to, type: "text",
        text: { body: `Novo pedido de agente de WhatsApp\nNome: ${clean(d.name)}\nWhatsApp: +${d.phone}\nNegócio: ${clean(d.business)}` },
      };
  try {
    const r = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(phoneId)}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!r.ok) console.error("aviso WhatsApp falhou", r.status);
  } catch (e) {
    console.error("aviso WhatsApp falhou", e instanceof Error ? e.message : "erro");
  }
}
