import { describe, expect, it, beforeEach, afterEach, vi } from "vitest";
import handler from "../api/waitlist";

declare const process: { env: Record<string, string | undefined> };


function call(body: unknown) {
  const out: { code: number; json?: unknown } = { code: 0 };
  const res = { status(c: number) { out.code = c; return res; }, json(b: unknown) { out.json = b; }, setHeader() {} };
  return handler({ method: "POST", body }, res).then(() => out);
}
const ok = { name: "Ana Silva", phone: "923456789", email: "", business: "saude", consent: true, lang: "pt", website: "" };

describe("api/waitlist", () => {
  const env = { ...process.env };
  beforeEach(() => {
    process.env.SUPABASE_URL = "https://x.supabase.co";
    process.env.SUPABASE_SERVICE_KEY = "k";
    process.env.WHATSAPP_ALERT_TOKEN = "t";
    process.env.WHATSAPP_ALERT_PHONE_ID = "123";
    process.env.VITE_WHATSAPP_NUMBER = "244958473498";
    delete process.env.WHATSAPP_ALERT_TEMPLATE;
  });
  afterEach(() => { Object.keys(process.env).forEach((k) => delete process.env[k]); Object.assign(process.env, env); vi.unstubAllGlobals(); });

  it("guarda no Supabase e avisa por WhatsApp", async () => {
    const f = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", f);
    const r = await call(ok);
    expect(r.code).toBe(200);
    expect(f).toHaveBeenCalledTimes(2);
    expect(String(f.mock.calls[0][0])).toContain("/rest/v1/waitlist");
    expect(String(f.mock.calls[1][0])).toContain("graph.facebook.com/v21.0/123/messages");
    const sent = JSON.parse(f.mock.calls[1][1].body);
    expect(sent.to).toBe("244958473498");
    expect(sent.text.body).toContain("Ana Silva");
  });

  it("chaves novas do Supabase vão só em apikey; chaves JWT também em Authorization", async () => {
    const f = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", f);
    process.env.SUPABASE_SERVICE_KEY = "sb_publishable_abc";
    await call(ok);
    expect(f.mock.calls[0][1].headers.Authorization).toBeUndefined();
    expect(f.mock.calls[0][1].headers.apikey).toBe("sb_publishable_abc");
    process.env.SUPABASE_SERVICE_KEY = "eyJabc.def.ghi";
    await call({ ...ok, phone: "923456780" });
    expect(f.mock.calls[2][1].headers.Authorization).toBe("Bearer eyJabc.def.ghi");
  });

  it("não falha o pedido se o aviso por WhatsApp der erro", async () => {
    const f = vi.fn().mockResolvedValueOnce({ ok: true, status: 200 }).mockResolvedValueOnce({ ok: false, status: 400 });
    vi.stubGlobal("fetch", f);
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await call(ok)).code).toBe(200);
  });

  it("sem chave do aviso não chama a Meta", async () => {
    delete process.env.WHATSAPP_ALERT_TOKEN;
    const f = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", f);
    await call(ok);
    expect(f).toHaveBeenCalledTimes(1);
  });
});
