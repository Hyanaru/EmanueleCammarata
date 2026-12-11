import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const slugs = ["alexandra", "jopper", "bookeasy", "lex11", "mcp"];
const mediaFiles = ["one.webp", "one.avif", "one-720.webp", "one-720.avif", "two.webp", "two.avif", "two-720.webp", "two-720.avif", "demo.mp4"];
const banned = ["legambiente", "bookeasy_calendar", "bookeasy123", "guest_email", "guest_phone", "bookeasy-calendar"];
const failures = [];
const fail = (message) => failures.push(message);

const catalog = readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
const block = (slug) => {
  const start = catalog.indexOf(`slug: "${slug}"`);
  const next = catalog.indexOf("slug:", start + 8);
  return catalog.slice(start, next === -1 ? undefined : next);
};
for (const slug of ["bookeasy", "lex11"]) {
  if (block(slug).includes("sourceUrl")) fail(`${slug} still has a source URL.`);
  if (!block(slug).includes("reconstruction: true")) fail(`${slug} must be marked as a reconstruction.`);
}
for (const slug of ["alexandra", "jopper", "mcp"]) {
  if (!block(slug).includes("https://github.com/Hyanaru/")) fail(`${slug} is missing its public repository.`);
}

for (const slug of slugs) {
  for (const file of mediaFiles) {
    const full = path.join(root, "public/media/projects", slug, file);
    if (!existsSync(full) || statSync(full).size < 1000) fail(`Missing or empty media: ${slug}/${file}`);
  }
  const video = path.join(root, "public/media/projects", slug, "demo.mp4");
  if (!existsSync(video)) continue;
  const duration = Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${video}"`, { encoding: "utf8" }).trim());
  if (Number.isNaN(duration) || duration < 8 || duration > 15.05) fail(`${slug} demo duration is out of range (${duration}).`);
  const audio = execSync(`ffprobe -v error -select_streams a -show_entries stream=codec_type -of csv=p=0 "${video}"`, { encoding: "utf8" }).trim();
  if (audio) fail(`${slug} demo contains audio.`);
  const tags = execSync(`ffprobe -v error -show_entries format_tags -of default=nw=1 "${video}"`, { encoding: "utf8" }).toLowerCase();
  for (const word of banned) if (tags.includes(word)) fail(`${slug} video metadata contains ${word}.`);
}

for (const file of [
  "public/documents/cv-it.pdf",
  "public/documents/cv-en.pdf",
  "public/documents/certifications/microservices-architect.pdf",
  "public/documents/certifications/microservices-professional.pdf",
  "public/documents/certifications/machine-learning.pdf",
  "public/documents/certifications/artificial-intelligence.pdf",
  "public/images/portrait.png",
  "public/images/certifications/aws.png",
]) {
  if (!existsSync(path.join(root, file))) fail(`Missing published document: ${file}`);
}

const scan = (dir) => {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) scan(full);
    else if (/\.(html|css|ts|mjs|astro|md|json|svg|txt|yml)$/i.test(entry)) {
      const text = readFileSync(full, "utf8").toLowerCase();
      for (const word of banned) if (text.includes(word)) fail(`${path.relative(root, full)} contains ${word}.`);
    }
  }
};
for (const dir of ["src", "public", "docs", "capture-fixtures", ".github"]) scan(path.join(root, dir));

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("Portfolio content checks passed.");
