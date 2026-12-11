import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const root = process.cwd();
const fixtures = path.join(root, "capture-fixtures");
const slugs = ["alexandra", "jopper", "bookeasy", "lex11", "mcp"];

const browser = await chromium.launch();
for (const slug of slugs) {
  const out = path.join(root, "public/media/projects", slug);
  mkdirSync(out, { recursive: true });
  const url = pathToFileURL(path.join(fixtures, slug, "index.html")).href;

  for (const [scene, name] of [["1", "one"], ["2", "two"]]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    await page.goto(url);
    await page.evaluate((value) => { document.documentElement.dataset.scene = value; }, scene);
    const png = path.join(out, `${name}.png`);
    await page.screenshot({ path: png });
    await page.close();
    const image = sharp(png);
    await image.clone().webp({ quality: 78 }).toFile(path.join(out, `${name}.webp`));
    await image.clone().resize(720).webp({ quality: 76 }).toFile(path.join(out, `${name}-720.webp`));
    await image.clone().avif({ quality: 48 }).toFile(path.join(out, `${name}.avif`));
    await image.clone().resize(720).avif({ quality: 45 }).toFile(path.join(out, `${name}-720.avif`));
  }

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: path.join(out, "raw"), size: { width: 1280, height: 720 } },
  });
  const page = await context.newPage();
  await page.goto(url);
  await page.waitForTimeout(4200);
  await page.evaluate(() => { document.documentElement.dataset.scene = "2"; });
  await page.waitForTimeout(5600);
  const video = page.video();
  await context.close();
  const recorded = await video?.path();
  if (!recorded) throw new Error(`No video for ${slug}`);
  const rendered = spawnSync("ffmpeg", [
    "-y", "-i", recorded, "-t", "12", "-an",
    "-vf", "scale=1280:720",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    path.join(out, "demo.mp4"),
  ], { stdio: "inherit" });
  if (rendered.status !== 0) throw new Error(`ffmpeg failed for ${slug}`);
}
await browser.close();
console.log("Captured five project demos.");
