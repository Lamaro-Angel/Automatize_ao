import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";

beforeEach(() => {
  localStorage.clear();
});

describe("página", () => {
  it("mostra o título principal em português por defeito", () => {
    render(<App lang="pt" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("O seu negócio atende, agenda e lembra. Sozinho.");
  });

  it("muda de idioma e atualiza o atributo lang do documento", async () => {
    render(<App lang="pt" />);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    await userEvent.click(within(nav).getByRole("button", { name: "Idioma" }));
    await userEvent.click(within(nav).getByRole("option", { name: /Français/ }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Votre entreprise répond");
    expect(document.documentElement.lang).toBe("fr");
    await userEvent.click(within(nav).getByRole("button", { name: /langue/i }));
    await userEvent.click(within(nav).getByRole("option", { name: /English/ }));
    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("automatize.lang")).toBe("en");
  });

  it("o botão de WhatsApp aponta para o contacto quando não há número configurado", () => {
    render(<App lang="pt" />);
    // o botão da secção "Quero um agente de WhatsApp" leva ao formulário, não ao contacto
    const links = screen.getAllByRole("link", { name: /WhatsApp/i }).filter((a) => a.getAttribute("href") !== "#reservar" && !a.getAttribute("href")!.startsWith("/"));
    expect(links.length).toBeGreaterThan(0);
    for (const a of links) expect(a).toHaveAttribute("href", "#contacto");
  });

  it("o topo tem a conversa simulada de WhatsApp (sem vídeo) e os selos de confiança", () => {
    const { container } = render(<App lang="pt" />);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector(".hero .psim")).not.toBeNull();
    expect(screen.getByRole("img", { name: /Clínica Sol/ })).toBeInTheDocument();
    expect(container.querySelectorAll(".trust li")).toHaveLength(3);
    expect(container.querySelectorAll(".checks li")).toHaveLength(3);
  });

  it("a página inicial lista os 6 serviços, cada um com a sua página e preço provisório", () => {
    const { container } = render(<App lang="pt" />);
    const cards = container.querySelectorAll<HTMLAnchorElement>(".services-grid .service");
    expect(cards).toHaveLength(6);
    expect(cards[0]).toHaveAttribute("href", "/servicos/whatsapp");
    expect(cards[0]).toHaveTextContent("Principal produto");
    expect(cards[0]).toHaveTextContent("35.000 Kz");
    expect(screen.getAllByText("Em produção")).toHaveLength(3);
  });

  it("os separadores por setor mudam o conteúdo e o pedido de WhatsApp", async () => {
    const user = userEvent.setup();
    render(<App lang="pt" />);
    const tabs = within(screen.getByRole("tablist", { name: "Por setor" })).getAllByRole("tab");
    expect(tabs).toHaveLength(6);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    const panel = screen.getByRole("tabpanel");
    expect(within(panel).getByRole("heading", { level: 3 })).toHaveTextContent("Enche a agenda");
    await user.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(within(screen.getByRole("tabpanel")).getByRole("heading", { level: 3 })).toHaveTextContent("Cadeiras ocupadas");
    await user.keyboard("{ArrowRight}");
    expect(tabs[2]).toHaveFocus();
    expect(within(screen.getByRole("tabpanel")).getByRole("img")).toHaveAttribute("src", "/img/setor-restauracao-1200.webp");
  });

  it("o FAQ abre e fecha as respostas", async () => {
    render(<App lang="pt" />);
    const q1 = screen.getByRole("button", { name: /número de WhatsApp/i });
    const q2 = screen.getByRole("button", { name: /português de Angola/i });
    expect(q1).toHaveAttribute("aria-expanded", "true");
    expect(q2).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(q2);
    expect(q2).toHaveAttribute("aria-expanded", "true");
    expect(q1).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(q2);
    expect(q2).toHaveAttribute("aria-expanded", "false");
  });

  it("o menu móvel abre e fecha", async () => {
    render(<App lang="pt" />);
    const burger = screen.getByRole("button", { name: "Abrir menu" });
    expect(burger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(burger);
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  });

  it("o menu leva às páginas Serviços e Como funciona e aos setores e perguntas", () => {
    render(<App lang="pt" />);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(within(nav).getByRole("link", { name: "Serviços" })).toHaveAttribute("href", "/servicos");
    expect(within(nav).getByRole("link", { name: "Como funciona" })).toHaveAttribute("href", "/como-funciona");
    expect(within(nav).getByRole("link", { name: "Setores" })).toHaveAttribute("href", "/#setores");
    expect(within(nav).getByRole("link", { name: "Perguntas" })).toHaveAttribute("href", "/#faq");
  });

  it("clicar num serviço abre a página de detalhes com preços provisórios", async () => {
    const { container } = render(<App lang="pt" path="/servicos" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Escolha o serviço");
    await userEvent.click(container.querySelector('.services-grid a[href="/servicos/agentes-de-voz"]')!);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Agentes de voz");
    expect(screen.getByRole("note")).toHaveTextContent("Este serviço está em produção.");
    expect(screen.getByText("90.000 Kz")).toBeInTheDocument();
    expect(screen.getByText(/Marina Manuel · Margarida Matias/)).toBeInTheDocument();
  });

  it("um serviço disponível não mostra o aviso de produção", () => {
    render(<App lang="pt" path="/servicos/sites-profissionais" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Sites profissionais");
    expect(screen.queryByRole("note")).toBeNull();
  });

  it("a página Como funciona tem os passos e a conversa de exemplo", () => {
    const { container } = render(<App lang="pt" path="/como-funciona" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Do primeiro contacto ao lembrete");
    expect(container.querySelectorAll(".timeline-step")).toHaveLength(4);
    expect(container.querySelector(".psim")).not.toBeNull();
  });

  it("um endereço desconhecido mostra a página de não encontrado", () => {
    render(<App lang="pt" path="/servicos/nao-existe" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Não encontrámos esta página.");
  });

  it("o rodapé tem os ícones das redes sociais", () => {
    render(<App lang="pt" />);
    const social = screen.getByRole("list", { name: "Redes sociais" });
    expect(within(social).getAllByRole("listitem")).toHaveLength(5);
  });
});
