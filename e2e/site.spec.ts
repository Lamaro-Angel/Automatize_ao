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
  await page.getByRole("button", { name: "FR", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Votre entreprise répond");
});

test("o carrossel de serviços avança com a seta", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/#servicos");
  const track = page.locator("#servicos .track");
  const before = await track.evaluate((e) => e.scrollLeft);
  await page.locator("#servicos").getByRole("button", { name: "Seguinte" }).click();
  await expect.poll(() => track.evaluate((e) => e.scrollLeft)).toBeGreaterThan(before);
});

test("o scroll horizontal da secção 'Como funciona' desloca os cartões", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const how = page.locator(".how");
  const top = await how.evaluate((e) => e.getBoundingClientRect().top + scrollY);
  const h = await how.evaluate((e) => (e as HTMLElement).offsetHeight);
  await page.evaluate((y) => window.scrollTo(0, y), top);
  const start = await page.locator(".how-track").evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m41);
  await page.evaluate((y) => window.scrollTo(0, y), top + h - 800);
  await expect.poll(() => page.locator(".how-track").evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m41)).toBeLessThan(start - 100);
});

test("todas as fotos existem e carregam", async ({ page }) => {
  const failed: string[] = [];
  page.on("response", (r) => { if (r.url().includes("/img/") && r.status() >= 400) failed.push(r.url()); });
  await page.goto("/");
  const srcs = await page.locator("img[src^='/img/']").evaluateAll((els) => els.map((e) => (e as HTMLImageElement).src));
  expect(srcs.length).toBeGreaterThanOrEqual(9);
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
