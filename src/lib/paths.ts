function joinBase(path: string, trailingSlashForPages: boolean): string {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `${base}/`;
  const isFile = /\.[a-z0-9]+$/i.test(clean);
  if (isFile) return `${base}${clean}`;
  if (!trailingSlashForPages) return `${base}${clean}`;
  return `${base}${clean.endsWith("/") ? clean : `${clean}/`}`;
}

export function withBase(path: string): string {
  return joinBase(path, true);
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(joinBase(path, true), site ?? "https://hyanaru.github.io").toString();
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
