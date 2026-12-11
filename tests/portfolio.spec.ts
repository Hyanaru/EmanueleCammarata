import { expect, test } from "@playwright/test";

const projects = [
  ["alexandra", "Alexandra", "https://github.com/Hyanaru/AIexandra"],
  ["jopper", "Jopper", "https://github.com/Hyanaru/Jopper"],
  ["bookeasy", "BookEasy", ""],
  ["lex11", "Lex11", ""],
  ["mcp", "MCP", "https://github.com/Hyanaru/MCP"],
] as const;

test("mostra i cinque progetti e non sfora in orizzontale", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Sono Emanuele");
  for (const [, name] of projects) {
    await expect(page.locator("#indice").getByRole("link", { name })).toBeVisible();
  }
  await expect(page.locator("#contatti")).toBeVisible();
  const image = page.locator("#alexandra img");
  const source = await image.getAttribute("src");
  expect(source?.endsWith("/")).toBe(false);
  expect((await page.request.get(source || "")).ok()).toBeTruthy();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("la home inglese è una pagina diretta", async ({ page }) => {
  const response = await page.goto("en/");
  expect(response?.ok()).toBeTruthy();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("I’m Emanuele");
  await page.reload();
  await expect(page.locator("#indice").getByRole("link", { name: "Lex11" })).toBeVisible();
});

for (const [slug, name, source] of projects) {
  test(`${name} si apre, si ricarica e cambia lingua`, async ({ page }) => {
    const response = await page.goto(`progetti/${slug}/`);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
    await page.reload();
    const video = page.locator("video");
    await expect(video).toHaveAttribute("preload", "none");
    await expect(video).toHaveJSProperty("paused", true);
    if (source) await expect(page.getByRole("link", { name: "Codice pubblico" })).toHaveAttribute("href", source);
    else await expect(page.getByRole("link", { name: "Codice pubblico" })).toHaveCount(0);
    if (slug === "bookeasy" || slug === "lex11") await expect(page.getByText("Ricostruzione dimostrativa").first()).toBeVisible();
    await page.getByRole("link", { name: "Passa all’inglese" }).click();
    await expect(page).toHaveURL(new RegExp(`/EmanueleCammarata/en/projects/${slug}/?$`));
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`/EmanueleCammarata/progetti/${slug}/?$`));
  });
}

test("il video parte solo su richiesta", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("progetti/mcp/");
  const video = page.locator("video");
  await expect(video).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: "Riproduci" }).click();
  await expect.poll(async () => video.evaluate((node) => (node as HTMLVideoElement).paused)).toBe(false);
  await page.getByRole("button", { name: "Pausa" }).click();
  await expect.poll(async () => video.evaluate((node) => (node as HTMLVideoElement).paused)).toBe(true);
});

test("la tastiera raggiunge un progetto sulla bacheca", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Il trascinamento appartiene alla bacheca desktop.");
  await page.goto("./");
  await page.locator("[data-pan-viewport]").focus();
  await page.keyboard.press("5");
  await expect(page.locator("#mcp")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/EmanueleCammarata\/progetti\/mcp\/?$/);
});

test("profilo e certificazioni rispondono", async ({ page }) => {
  await page.goto("profilo/");
  await expect(page.getByRole("heading", { level: 1, name: "Emanuele Cammarata" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Curriculum|CV/ })).toHaveCount(0);
  for (const asset of [
    "documents/certifications/artificial-intelligence.pdf",
    "images/portrait.jpg",
    "images/certifications/aws.png",
  ]) {
    expect((await page.request.get(asset)).ok()).toBeTruthy();
  }
  for (const slug of projects.map(([slug]) => slug)) {
    expect((await page.request.get(`media/projects/${slug}/demo.mp4`)).ok()).toBeTruthy();
    expect((await page.request.get(`media/projects/${slug}/two.avif`)).ok()).toBeTruthy();
  }
});
