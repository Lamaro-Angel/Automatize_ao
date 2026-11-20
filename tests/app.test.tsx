import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";

beforeEach(() => {
  localStorage.clear();
});

describe("página", () => {
  it("mostra o título principal em português por defeito", () => {
    render(<App lang="pt" full />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("O seu negócio atende, agenda e lembra. Sozinho.");
  });

  it("muda de idioma e atualiza o atributo lang do documento", async () => {
    render(<App lang="pt" full />);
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
    render(<App lang="pt" full />);
    // o botão da secção "Quero um agente de WhatsApp" leva ao formulário, não ao contacto
    const links = screen.getAllByRole("link", { name: /WhatsApp/i }).filter((a) => a.getAttribute("href") !== "#reservar");
    expect(links.length).toBeGreaterThan(0);
    for (const a of links) expect(a).toHaveAttribute("href", "#contacto");
  });

  it("o topo tem o vídeo (mudo, em ciclo) com imagem de capa e os selos de confiança", () => {
    const { container } = render(<App lang="pt" full />);
    const v = container.querySelector("video.hero-video") as HTMLVideoElement;
    expect(v).not.toBeNull();
    expect(v.muted).toBe(true);
    expect(v.loop).toBe(true);
    expect(v.getAttribute("poster")).toBe("/video/hero-poster.webp");
    expect(container.querySelectorAll(".trust li")).toHaveLength(3);
    expect(container.querySelectorAll(".checks li")).toHaveLength(3);
  });

  it("tem os 5 serviços, a galeria de fotos e os 3 cartões empilhados", () => {
    const { container } = render(<App lang="pt" full />);
    expect(container.querySelectorAll(".services-grid .service")).toHaveLength(5);
    expect(container.querySelectorAll(".gallery-item img")).toHaveLength(5);
    expect(container.querySelectorAll(".stack-card")).toHaveLength(3);
  });

  it("todas as fotos de conteúdo têm texto alternativo e carregam versões otimizadas", () => {
    const { container } = render(<App lang="pt" full />);
    container.querySelectorAll(".gallery-item img").forEach((img) => {
      expect(img.getAttribute("alt")?.length).toBeGreaterThan(5);
      expect(img.getAttribute("srcset")).toMatch(/-640\.webp 640w/);
    });
  });

  it("lista os 6 serviços, 3 deles marcados como em breve", () => {
    render(<App lang="pt" full />);
    expect(screen.getAllByText("Em breve")).toHaveLength(3);
    expect(screen.getByRole("heading", { name: "Agentes de IA no WhatsApp" })).toBeInTheDocument();
  });

  it("os separadores por setor mudam o conteúdo e o pedido de WhatsApp", async () => {
    const user = userEvent.setup();
    render(<App lang="pt" full />);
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
    render(<App lang="pt" full />);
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
    render(<App lang="pt" full />);
    const burger = screen.getByRole("button", { name: "Abrir menu" });
    expect(burger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(burger);
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  });

  it("no modo reduzido mostra menu, topo, serviços, setores e rodapé", () => {
    const { container } = render(<App lang="pt" full={false} />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("tablist", { name: "Por setor" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    for (const id of ["agendamento", "para-quem", "faq"]) expect(container.querySelector(`#${id}`)).toBeNull();
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(within(nav).getByRole("link", { name: "Serviços" })).toHaveAttribute("href", "#servicos");
    expect(container.querySelector("#servicos")).not.toBeNull();
    expect(screen.getByRole("heading", { name: "API de voz" })).toBeInTheDocument();
    for (const n of ["Margarida Matias", "Jasper", "Jacinto Ferreira"]) expect(screen.getAllByText(new RegExp(n)).length).toBeGreaterThan(0);
    expect(within(nav).getByRole("link", { name: "Setores" })).toHaveAttribute("href", "#setores");
    expect(screen.getByRole("link", { name: "Ver serviços" })).toHaveAttribute("href", "#servicos");
  });
});
