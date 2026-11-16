import { validateWaitlist, type WaitlistInput } from "../src/lib/waitlist.js";

/** Função da Vercel: recebe a inscrição e guarda-a no Supabase (tabela `waitlist`).
 *  Precisa das variáveis SUPABASE_URL e SUPABASE_SERVICE_KEY (Vercel > Settings > Environment Variables). */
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
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return res.status(503).json({ ok: false, error: "not_configured" });

  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/waitlist`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ ...v.data, source: "site" }),
    });
    // 409 = número já inscrito: tratamos como sucesso.
    if (r.ok || r.status === 409) return res.status(200).json({ ok: true });
    return res.status(502).json({ ok: false, error: "storage" });
  } catch {
    return res.status(502).json({ ok: false, error: "storage" });
  }
}
