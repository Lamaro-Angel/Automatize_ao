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
