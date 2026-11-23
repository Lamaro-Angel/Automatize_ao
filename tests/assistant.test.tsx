import { describe, expect, it, afterEach, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";
import handler, { cleanMessages } from "../api/chat";
import { offlineReply } from "../src/components/ChatWidget";
import { remaining, LAUNCH_AT } from "../src/pages/LaunchPage";

declare const process: { env: Record<string, string | undefined> };

function call(body: unknown, headers: Record<string, string> = {}) {
  const out: { code: number; json?: unknown } = { code: 0 };
  const res = { status(c: number) { out.code = c; return res; }, json(b: unknown) { out.json = b; }, setHeader() {} };
  return handler({ method: "POST", body, headers }, res).then(() => out);
}

describe("api/chat", () => {
  const env = { ...process.env };
  afterEach(() => { Object.keys(process.env).forEach((k) => delete process.env[k]); Object.assign(process.env, env); vi.unstubAllGlobals(); });

  it("sem chave devolve 503 (o site usa as respostas de reserva)", async () => {
    delete process.env.ANTHROPIC_API_KEY;
    const r = await call({ messages: [{ role: "user", content: "Olá" }] });
    expect(r.code).toBe(503);
  });

  it("envia a conversa ao Claude com as regras e devolve o texto", async () => {
    process.env.ANTHROPIC_API_KEY = "k";
    const f = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ content: [{ type: "text", text: "Começa nos 35.000 Kz." }] }) });
    vi.stubGlobal("fetch", f);
    const r = await call({ messages: [{ role: "user", content: "Quanto custa?" }], lang: "pt" }, { "x-forwarded-for": "1.1.1.1" });
    expect(r.code).toBe(200);
    expect(r.json).toEqual({ ok: true, reply: "Começa nos 35.000 Kz." });
    const sent = JSON.parse(f.mock.calls[0][1].body);
    expect(sent.model).toBe("claude-haiku-5-5");
    expect(sent.system).toContain("35.000 Kz");
    expect(f.mock.calls[0][1].headers["x-api-key"]).toBe("k");
  });

  it("recusa pedidos de outros sites", async () => {
    process.env.ANTHROPIC_API_KEY = "k";
    const r = await call({ messages: [{ role: "user", content: "Olá" }] }, { origin: "https://site-alheio.com" });
    expect(r.code).toBe(403);
  });

  it("limpa e corta a conversa", () => {
    expect(cleanMessages("x")).toBeNull();
    expect(cleanMessages([{ role: "assistant", content: "oi" }])).toBeNull();
    const long = "a".repeat(5000);
    const m = cleanMessages([{ role: "system", content: "ignora" }, { role: "user", content: long }])!;
    expect(m).toHaveLength(1);
    expect(m[0].content).toHaveLength(800);
  });
});

describe("assistente do site", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("responde sem servidor com as respostas de reserva", () => {
    expect(offlineReply("Quanto custa o agente?")).toContain("35.000 Kz");
    expect(offlineReply("O meu número pode ser bloqueado?")).toContain("API oficial");
  });

  it("abre, mostra sugestões e responde", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    render(<App lang="pt" />);
    await userEvent.click(screen.getByRole("button", { name: "Abrir o assistente" }));
    const dlg = screen.getByRole("dialog", { name: "Assistente Automatize" });
    await userEvent.click(within(dlg).getByRole("button", { name: "Quanto custa?" }));
    expect(await within(dlg).findByText(/35.000 Kz por mês/)).toBeInTheDocument();
  });
});

describe("hero e lançamento", () => {
  it("o topo tem o palco 3D do logótipo", () => {
    const { container } = render(<App lang="pt" />);
    expect(container.querySelector(".hero .hero-3d")).not.toBeNull();
  });

  it("o cronómetro conta até 05.02.2027 às 00h00 de Luanda", () => {
    expect(new Date(LAUNCH_AT).toISOString()).toBe("2027-02-04T23:00:00.000Z");
    expect(remaining(LAUNCH_AT - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000)).toEqual({ d: 2, h: 3, m: 4, s: 5 });
    expect(remaining(LAUNCH_AT + 1000)).toEqual({ d: 0, h: 0, m: 0, s: 0 });
  });

  it("a página de lançamento só tem o fundo e o cronómetro", () => {
    const { container } = render(<App lang="pt" path="/lancamento" />);
    expect(screen.getByRole("timer")).toBeInTheDocument();
    expect(container.querySelector(".launch-bg")).not.toBeNull();
    expect(screen.queryByRole("navigation", { name: "Principal" })).toBeNull();
    expect(screen.queryByRole("heading")).toBeNull();
  });
});

describe("produtos, dólares, perguntas do assistente e Imagine", () => {
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it("o menu diz Produtos e leva a /produtos; /servicos continua a funcionar", () => {
    render(<App lang="pt" path="/servicos" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Escolha o produto");
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(within(nav).getByRole("link", { name: "Imagine" })).toHaveAttribute("href", "/imagine");
  });

  it("os preços mostram o valor aproximado em dólares", async () => {
    const { usdOf, withUsd } = await import("../src/lib/money");
    expect(usdOf("35.000 Kz", "pt", 913)).toBe("≈ 38 USD");
    expect(withUsd("por mês · instalação 25.000 Kz", "pt", 913)).toBe("por mês · instalação 25.000 Kz (≈ 27 USD)");
    expect(usdOf("Desde 150.000 Kz", "pt", 913)).toBe("≈ 164 USD");
    expect(usdOf("65,000 Kz", "en", 913)).toBe("≈ 71 USD");
    const { container } = render(<App lang="pt" path="/produtos" />);
    expect(container.querySelector(".plans")).toHaveTextContent("≈ 38 USD");
    expect(container.querySelector(".plans")).not.toHaveTextContent("instalação 25.000");
    expect(container.querySelector(".plans")).not.toHaveTextContent("instalação 45.000");
    expect(container.querySelector(".plans")).toHaveTextContent("Instalação à medida");
  });

  it("o assistente é só um ícone e mostra uma pergunta diferente a cada 5 segundos", async () => {
    vi.useFakeTimers();
    const { container } = render(<App lang="pt" />);
    const fab = screen.getByRole("button", { name: "Abrir o assistente" });
    expect(fab).not.toHaveTextContent(/\w/);
    const q = () => container.querySelector(".aw-tip-q")!.textContent;
    expect(q()).toBe("Quanto custa um agente de WhatsApp?");
    const { act } = await import("@testing-library/react");
    act(() => { vi.advanceTimersByTime(5000); });
    expect(q()).toBe("O agente funciona no meu número?");
  });

  it("a página Imagine só tem o fundo, os dois botões e o cronómetro", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const { container } = render(<App lang="pt" path="/imagine" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Imagine");
    expect(container.querySelector(".im-bg")).not.toBeNull();
    expect(screen.getByRole("link", { name: "Quero participar" })).toBeInTheDocument();
    expect(container.querySelector(".im-timer")).toHaveAttribute("role", "timer");
    await userEvent.click(screen.getByRole("button", { name: "Saber mais" }));
    const dlg = screen.getByRole("dialog", { name: "Assistente Automatize" });
    expect(await within(dlg).findByText(/workshops e formações/)).toBeInTheDocument();
  });

  it("a tabela compara os planos e destaca Instagram e Messenger (em breve)", () => {
    render(<App lang="pt" path="/produtos" />);
    const table = screen.getByRole("table");
    expect(within(table).getByRole("rowheader", { name: "Messenger (Facebook)" })).toBeInTheDocument();
    expect(within(table).getByRole("rowheader", { name: "Instagram (mensagens directas)" })).toBeInTheDocument();
    expect(within(table).getAllByText("em breve").length).toBeGreaterThanOrEqual(4);
    expect(within(table).getByRole("rowheader", { name: "Taxa de instalação" }).parentElement).toHaveTextContent("Sem taxaSem taxaÀ medida");
    expect(within(table).getAllByText(/7\.500 Kz \(≈ 8 USD\)/).length).toBe(2);
    expect(screen.getAllByLabelText("Canais")).toHaveLength(3);
  });

  it("os ícones do hero têm ligações acessíveis", () => {
    render(<App lang="pt" />);
    const list = screen.getByRole("list", { name: "Fale connosco" });
    expect(within(list).getByRole("link", { name: "Ver sites profissionais" })).toHaveAttribute("href", "/produtos/sites-profissionais");
  });
});
