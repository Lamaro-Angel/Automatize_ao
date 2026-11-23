import { ASSISTANT_RULES } from "../src/lib/assistantKnowledge.js";

/** Função da Vercel: assistente do site. Envia a conversa ao Claude (Anthropic) e devolve a resposta.
 *  Precisa de ANTHROPIC_API_KEY. Opcional: ANTHROPIC_MODEL (por defeito claude-haiku-5-5).
 *  Sem chave devolve 503 e o site usa as respostas de reserva.
 *  As conversas não são guardadas em base de dados nem escritas nos registos. */
declare const process: { env: Record<string, string | undefined> };
interface Req { method?: string; body?: unknown; headers?: Record<string, string | string[] | undefined> }
interface Res { status(code: number): Res; json(body: unknown): void; setHeader(k: string, v: string): void }
interface Msg { role: "user" | "assistant"; content: string }

const MAX_TURNS = 12;
const MAX_CHARS = 800;
const LIMIT = 20; // mensagens por IP
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function header(req: Req, k: string): string {
  const v = req.headers?.[k];
  return (Array.isArray(v) ? v[0] : v) ?? "";
}

function allowedOrigin(origin: string): boolean {
  if (!origin) return true;
  try {
    const h = new URL(origin).hostname;
    return h === "localhost" || h === "127.0.0.1" || h.endsWith(".vercel.app") || h === "automatize.ao" || h.endsWith(".automatize.ao");
  } catch {
    return false;
  }
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

export function cleanMessages(input: unknown): Msg[] | null {
  if (!Array.isArray(input)) return null;
  const msgs = input
    .filter((m): m is Msg => !!m && typeof m === "object" && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .filter((m) => m.content.length > 0)
    .slice(-MAX_TURNS);
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  return msgs;
}

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }
  if (!allowedOrigin(header(req, "origin"))) return res.status(403).json({ ok: false, error: "origin" });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(503).json({ ok: false, error: "not_configured" });

  const ip = header(req, "x-forwarded-for").split(",")[0].trim() || "anon";
  if (rateLimited(ip)) return res.status(429).json({ ok: false, error: "rate" });

  let body: { messages?: unknown; lang?: unknown } = {};
  try {
    body = (typeof req.body === "string" ? JSON.parse(req.body) : req.body) ?? {};
  } catch {
    return res.status(400).json({ ok: false, error: "json" });
  }
  const messages = cleanMessages(body.messages);
  if (!messages) return res.status(400).json({ ok: false, error: "invalid" });
  const lang = body.lang === "en" || body.lang === "fr" ? body.lang : "pt";

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
        max_tokens: 400,
        system: `${ASSISTANT_RULES}\n\nIdioma escolhido no site: ${lang}.`,
        messages,
      }),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: "upstream" });
    const data = (await r.json()) as { content?: { type: string; text?: string }[] };
    const reply = (data.content ?? []).filter((c) => c.type === "text").map((c) => c.text ?? "").join("").trim();
    if (!reply) return res.status(502).json({ ok: false, error: "empty" });
    return res.status(200).json({ ok: true, reply });
  } catch {
    return res.status(502).json({ ok: false, error: "upstream" });
  }
}
