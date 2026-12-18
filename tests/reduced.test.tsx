import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";

async function load() {
  vi.resetModules();
  vi.stubEnv("VITE_FULL_SITE", "");
  return (await import("../src/App")).default;
}

describe("modo reduzido: só agentes de WhatsApp e Imagine", () => {
  beforeEach(() => { window.history.replaceState(null, "", "/"); });

  it("o menu só tem Início, WhatsApp, Imagine, Setores e Perguntas", async () => {
    const App = await load();
    render(<App lang="pt" path="/" />);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    const hrefs = within(nav).getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/produtos/whatsapp");
    expect(hrefs).toContain("/imagine");
    expect(hrefs.some((h) => h === "/produtos" || h === "/como-funciona")).toBe(false);
    expect(document.querySelector("#servicos")).toBeNull();
  });

  it("páginas escondidas voltam ao início", async () => {
    const App = await load();
    for (const p of ["/produtos", "/servicos", "/como-funciona", "/produtos/agentes-de-voz", "/lancamento"]) {
      window.history.replaceState(null, "", p);
      const { unmount } = render(<App lang="pt" path={p} />);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/atende, agenda e lembra/);
      expect(window.location.pathname).toBe("/");
      unmount();
    }
  });

  it("WhatsApp e Imagine continuam visíveis", async () => {
    const App = await load();
    const a = render(<App lang="pt" path="/produtos/whatsapp" />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent("Agentes de voz →");
    a.unmount();
    render(<App lang="pt" path="/imagine" />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
