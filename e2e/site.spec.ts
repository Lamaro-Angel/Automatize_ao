import { expect, test } from "@playwright/test";

const viewports = [
  { name: "telemóvel", width: 390, height: 844 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "portátil", width: 1440, height: 900 },
];

for (const v of viewports) {
  test(`sem scroll horizontal em ${v.name}`, async ({ page }) => {
    await page.setViewportSize({ width: v.width, height: v.height });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("troca de idioma para francês", async ({ page }) => {
  await page.goto("/");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.getByRole("button", { name: "Idioma" }).click();
  await page.getByRole("option", { name: /Français/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Votre entreprise répond");
});

test("a página inicial mostra o topo, os serviços, os setores, as perguntas e o rodapé", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#servicos .service")).toHaveCount(6);
  await expect(page.locator("#setores")).toBeVisible();
  await expect(page.locator("#faq")).toBeVisible();
  await expect(page.locator("footer .socials li")).toHaveCount(5);
  await page.getByRole("tab", { name: "Oficinas" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Entradas organizadas");
});

test("Serviços leva à lista e cada serviço tem a sua página (também ao abrir o endereço direto)", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Serviços" }).click();
  await expect(page).toHaveURL(/\/servicos$/);
  await page.locator('.services-grid a[href="/servicos/api-de-voz"]').click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("API de voz");
  await expect(page.getByRole("note")).toContainText("em produção");
  await page.goBack();
  await expect(page).toHaveURL(/\/servicos$/);
  await page.goto("/servicos/whatsapp");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Agentes de IA no WhatsApp");
  await page.goto("/como-funciona");
  await expect(page.locator(".timeline-step")).toHaveCount(4);
});

test("todas as fotos existem e carregam", async ({ page }) => {
  const failed: string[] = [];
  page.on("response", (r) => { if (r.url().includes("/img/") && r.status() >= 400) failed.push(r.url()); });
  await page.goto("/");
  const srcs = await page.locator("img[src^='/img/']").evaluateAll((els) => els.map((e) => (e as HTMLImageElement).src));
  expect(srcs.length).toBeGreaterThanOrEqual(1);
  for (const s of srcs) {
    const r = await page.request.get(s);
    expect(r.status(), s).toBe(200);
  }
  expect(failed).toEqual([]);
});

test("a entrada com o logótipo desaparece e o título fica visível", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#intro")).toHaveCount(0, { timeout: 6000 });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("o topo mostra a conversa de WhatsApp a acontecer (sem vídeo)", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("video")).toHaveCount(0);
  await expect.poll(() => page.locator(".hero .psim-msg").count(), { timeout: 10000 }).toBeGreaterThanOrEqual(2);
});
