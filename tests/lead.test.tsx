import { describe, expect, it, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";
import { normalizePhone, validateWaitlist } from "../src/lib/waitlist";

describe("validação da lista de espera", () => {
  const ok = { name: "Ana Silva", phone: "923 456 789", email: "", business: "saude", consent: true, lang: "pt", website: "" };

  it("normaliza números angolanos e internacionais", () => {
    expect(normalizePhone("923 456 789")).toBe("244923456789");
    expect(normalizePhone("+244 923 456 789")).toBe("244923456789");
    expect(normalizePhone("00351912345678")).toBe("351912345678");
    expect(normalizePhone("12345")).toBeNull();
  });

  it("aceita uma inscrição válida e deixa o e-mail vazio como nulo", () => {
    const r = validateWaitlist(ok);
    expect(r).toEqual({ ok: true, data: { name: "Ana Silva", phone: "244923456789", email: null, business: "saude", lang: "pt" } });
  });

  it("recusa cada campo inválido e o campo-armadilha", () => {
    expect(validateWaitlist({ ...ok, name: "A" })).toEqual({ ok: false, field: "name" });
    expect(validateWaitlist({ ...ok, phone: "abc" })).toEqual({ ok: false, field: "phone" });
    expect(validateWaitlist({ ...ok, email: "sem-arroba" })).toEqual({ ok: false, field: "email" });
    expect(validateWaitlist({ ...ok, business: "x" })).toEqual({ ok: false, field: "business" });
    expect(validateWaitlist({ ...ok, consent: false })).toEqual({ ok: false, field: "consent" });
    expect(validateWaitlist({ ...ok, website: "http://spam" })).toEqual({ ok: false, field: "bot" });
  });
});

describe("secção Quero um agente de WhatsApp", () => {
  beforeEach(() => { localStorage.clear(); vi.restoreAllMocks(); });

  it("mostra o título, as notificações e o formulário", () => {
    render(<App lang="pt" />);
    expect(screen.getByRole("heading", { level: 2, name: "Nunca mais perca um cliente no WhatsApp." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Quero um agente de WhatsApp" })).toHaveAttribute("href", "#reservar");
    expect(screen.queryByText(/lista de espera/i)).toBeNull();
    expect(screen.getByLabelText("Nome")).toBeInTheDocument();
  });

  it("mostra erro quando falta o nome e não envia", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<App lang="pt" />);
    await userEvent.click(screen.getByRole("button", { name: "Quero o meu agente" }));
    expect(await screen.findByText("Escreva o seu nome.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envia os dados e mostra a confirmação", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    render(<App lang="pt" />);
    await userEvent.type(screen.getByLabelText("Nome"), "Ana Silva");
    await userEvent.type(screen.getByLabelText("WhatsApp"), "923456789");
    await userEvent.selectOptions(screen.getByLabelText("Tipo de negócio"), "beleza");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: "Quero o meu agente" }));
    expect(await screen.findByText("Recebemos o seu pedido!")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("/api/waitlist", expect.objectContaining({ method: "POST" }));
  });

  it("mostra uma mensagem quando o servidor falha", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    render(<App lang="pt" />);
    await userEvent.type(screen.getByLabelText("Nome"), "Ana Silva");
    await userEvent.type(screen.getByLabelText("WhatsApp"), "923456789");
    await userEvent.selectOptions(screen.getByLabelText("Tipo de negócio"), "beleza");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: "Quero o meu agente" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível enviar agora");
  });
});
