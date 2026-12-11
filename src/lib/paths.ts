export function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `${base}/`;
  return `${base}${clean.endsWith("/") ? clean : `${clean}/`}`;
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  const clean = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const joined = clean === "/" ? `${base}/` : `${base}${clean.endsWith("/") ? clean : `${clean}/`}`;
  return new URL(joined, site ?? "https://hyanaru.github.io").toString();
}

export function projectPath(lang: "it" | "en", slug: string): string {
  return lang === "it" ? `/progetti/${slug}/` : `/en/projects/${slug}/`;
}

export function homePath(lang: "it" | "en"): string {
  return lang === "it" ? "/" : "/en/";
}

export function profilePath(lang: "it" | "en"): string {
  return lang === "it" ? "/profilo/" : "/en/profile/";
}
