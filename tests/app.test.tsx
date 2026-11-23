import { describe, expect, it, beforeEach, vi } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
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

  it("o topo tem o logótipo (sem telemóvel simulado) e os selos de confiança", () => {
    const { container } = render(<App lang="pt" />);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector(".hero .psim")).toBeNull();
    expect(container.querySelector(".hero-visual img")).toHaveAttribute("src", "/brand/automatize-simbolo-lima.svg");
    expect(container.querySelectorAll(".trust li")).toHaveLength(3);
    expect(container.querySelectorAll(".checks li")).toHaveLength(3);
  });

  it("a página inicial lista os 6 serviços com foto, e só o WhatsApp tem preço", () => {
    const { container } = render(<App lang="pt" />);
    const cards = container.querySelectorAll<HTMLAnchorElement>(".services-grid .service");
    expect(cards).toHaveLength(6);
    expect(cards[0]).toHaveAttribute("href", "/servicos/whatsapp");
    expect(cards[0]).toHaveTextContent("Serviço principal");
    expect(cards[0]).toHaveTextContent("35.000 Kz");
    cards.forEach((c) => expect(c.querySelector(".service-img img")).not.toBeNull());
    Array.from(cards).slice(1).forEach((c) => {
      expect(c).not.toHaveTextContent("Kz");
      expect(c).toHaveTextContent("Orçamento à medida");
    });
    expect(screen.getAllByText("Em breve")).toHaveLength(3);
  });

  it("os separadores por setor mudam o conteúdo e o pedido de WhatsApp", async () => {
    const user = userEvent.setup();
    render(<App lang="pt" />);
    const tabs = within(screen.getByRole("tablist", { name: "Por sector" })).getAllByRole("tab");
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
    const q1 = screen.getByRole("button", { name: /Posso usar o agente/i });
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
    expect(within(nav).getByRole("button", { name: "Serviços" })).toHaveAttribute("aria-expanded", "false");
    expect(within(nav).getByRole("link", { name: "Como funciona" })).toHaveAttribute("href", "/como-funciona");
    expect(within(nav).getByRole("link", { name: "Sectores" })).toHaveAttribute("href", "/#setores");
    expect(within(nav).getByRole("link", { name: "Perguntas" })).toHaveAttribute("href", "/#faq");
  });

  it("o botão Serviços tem seta e mostra todos os serviços", async () => {
    render(<App lang="pt" />);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    const btn = within(nav).getByRole("button", { name: "Serviços" });
    expect(btn.querySelector(".chev")).not.toBeNull();
    await userEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    const panel = document.getElementById("menu-servicos")!;
    expect(within(panel).getAllByRole("link")).toHaveLength(7);
    expect(within(panel).getByRole("link", { name: /Agentes de voz/ })).toHaveAttribute("href", "/servicos/agentes-de-voz");
    expect(within(panel).getByRole("link", { name: /Ver todos os serviços/ })).toHaveAttribute("href", "/servicos");
  });

  it("clicar num serviço abre a página de detalhes, sem preços fora do WhatsApp", async () => {
    const { container } = render(<App lang="pt" path="/servicos" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Escolha o serviço");
    await userEvent.click(container.querySelector('.services-grid a[href="/servicos/agentes-de-voz"]')!);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Agentes de voz");
    expect(screen.getByRole("note")).toHaveTextContent("Este serviço chega em breve.");
    expect(screen.queryByText(/Kz/)).toBeNull();
    expect(screen.getByRole("heading", { name: "Orçamento à medida, sem compromisso." })).toBeInTheDocument();
    expect(document.querySelector(".page-photo img")).toHaveAttribute("src", "/img/servico-voz-1200.webp");
    expect(screen.getByText(/Yara Yaela · Marina Manuel · Arsénio Miguel/)).toBeInTheDocument();
  });

  it("um serviço disponível não mostra o aviso de produção", () => {
    render(<App lang="pt" path="/servicos/sites-profissionais" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Sites profissionais");
    expect(screen.queryByRole("note")).toBeNull();
  });

  it("a página Como funciona tem os passos e a conversa de exemplo", () => {
    const { container } = render(<App lang="pt" path="/como-funciona" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("O que acontece quando um cliente lhe escreve.");
    expect(container.querySelectorAll(".timeline-step")).toHaveLength(4);
    expect(container.querySelector(".psim")).not.toBeNull();
  });

  it("na simulação, o visitante escolhe o negócio e conversa com o agente", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App lang="pt" path="/como-funciona" />);
    const chat = document.querySelector(".idemo-body") as HTMLElement;
    await act(async () => { vi.advanceTimersByTime(1500); });
    expect(chat).toHaveTextContent("assistente da Clínica Sol");
    await user.click(screen.getByRole("button", { name: "Beleza" }));
    await act(async () => { vi.advanceTimersByTime(1500); });
    expect(chat).toHaveTextContent("Salão Kianda");
    await user.click(screen.getByRole("button", { name: "Quero fazer tranças" }));
    await act(async () => { vi.advanceTimersByTime(1500); });
    expect(chat).toHaveTextContent("As tranças levam cerca de 4 horas");
    await user.click(screen.getByRole("button", { name: "Amanhã à tarde" }));
    await act(async () => { vi.advanceTimersByTime(1500); });
    await user.click(screen.getByRole("button", { name: "Com a Joana" }));
    await act(async () => { vi.advanceTimersByTime(1500); });
    expect(chat).toHaveTextContent("Reservado com a Joana!");
    expect(screen.getByRole("link", { name: "Quero isto no meu negócio" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Recomeçar" }));
    await act(async () => { vi.advanceTimersByTime(1500); });
    expect(chat).not.toHaveTextContent("Reservado com a Joana!");
    vi.useRealTimers();
  });

  it("na simulação, o visitante escreve e o agente responde pelos gatilhos", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App lang="pt" path="/como-funciona" />);
    const chat = document.querySelector(".idemo-body") as HTMLElement;
    const box = screen.getByRole("textbox", { name: "Escreva uma mensagem" });
    const send = async (text: string) => {
      await user.type(box, text);
      await user.click(screen.getByRole("button", { name: "Enviar" }));
      await act(async () => { vi.advanceTimersByTime(1500); });
    };
    await act(async () => { vi.advanceTimersByTime(1500); });
    await send("Olá, quanto custa?");
    expect(chat).toHaveTextContent("A clínica geral custa 15.000 Kz");
    await send("A que horas abrem?");
    expect(chat).toHaveTextContent("Atendemos de segunda a sexta");
    await send("Aceitam Multicaixa?");
    expect(chat).toHaveTextContent("Aceitamos Multicaixa Express");
    await send("blá blá xyz");
    expect(chat).toHaveTextContent("Desculpe, não percebi bem");
    await send("é para o meu filho");
    expect(chat).toHaveTextContent("Para pediatria tenho quinta");
    await send("sábado");
    expect(chat).toHaveTextContent("Está marcado!");
    expect(screen.getByRole("link", { name: "Quero isto no meu negócio" })).toBeInTheDocument();
    vi.useRealTimers();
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

  it("o rodapé tem ligações discretas para Privacidade e Termos", () => {
    render(<App lang="pt" />);
    const base = document.querySelector(".footer-base")!;
    expect(within(base as HTMLElement).getByRole("link", { name: "Privacidade" })).toHaveAttribute("href", "/privacidade");
    expect(within(base as HTMLElement).getByRole("link", { name: "Termos de uso" })).toHaveAttribute("href", "/termos");
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(within(nav).queryByRole("link", { name: "Privacidade" })).toBeNull();
  });

  it("a página de privacidade mostra a lei, os direitos e o contacto", () => {
    render(<App lang="pt" path="/privacidade" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Política de Privacidade");
    expect(screen.getByRole("heading", { name: "10. Os seus direitos" })).toBeInTheDocument();
    expect(screen.getAllByText(/Lei n.º 22\/11/).length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: "Contacto e dados da empresa" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Termos de Uso" })).toHaveAttribute("href", "/termos");
  });

  it("os termos têm a suspensão por atraso e a revisão por câmbio", () => {
    render(<App lang="pt" path="/termos" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Termos de Uso");
    expect(screen.getByText(/há mais de 5 dias/)).toBeInTheDocument();
    expect(screen.getByText(/mais de 10%/)).toBeInTheDocument();
  });

  it("noutro idioma, avisa que o texto legal vale em português", () => {
    render(<App lang="en" path="/termos" />);
    expect(screen.getByText(/only available in Portuguese/)).toBeInTheDocument();
  });
});
