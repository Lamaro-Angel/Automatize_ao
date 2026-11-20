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

test("o site publicado mostra o topo, os serviços, os setores e o rodapé", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main > section")).toHaveCount(4);
  await expect(page.locator("#servicos")).toBeVisible();
  await expect(page.getByRole("heading", { name: "API de voz" })).toBeVisible();
  await expect(page.locator("#setores")).toBeVisible();
  await expect(page.locator("footer")).toHaveCount(1);
  await page.getByRole("tab", { name: "Oficinas" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Entradas organizadas");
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

test("o vídeo do topo carrega e está a tocar", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const video = page.locator("video.hero-video");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 8000 }).toBeGreaterThan(0.5);
  expect(await video.evaluate((v: HTMLVideoElement) => v.currentSrc)).toContain("/video/hero-1280.mp4");
});
