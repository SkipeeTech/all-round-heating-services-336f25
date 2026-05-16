import type { PageConfig } from "../types/variant-config";

export function normalizePagePath(path: string): string {
  if (typeof path !== "string" || path.trim() === "") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/{2,}/g, "/");
}

export function isHomePath(p: string): boolean {
  return p === "/" || p === "/home";
}

/**
 * Finds the home page from a pages array.
 * Priority: path === "/" > path === "/home" > id === "home" > first page.
 */
export function resolveHomePage(pages: PageConfig[]): PageConfig | undefined {
  return (
    pages.find((p) => p.path === "/") ??
    pages.find((p) => p.path === "/home") ??
    pages.find((p) => p.id === "home") ??
    pages[0]
  );
}

/** Resolves the canonical home path from siteData (e.g. "/" or "/home" in multipage mode). */
export function getHomePathFromSiteData(siteData: any): string {
  if (siteData?.pageMode !== "multi") return "/";
  const pages: PageConfig[] =
    Array.isArray(siteData?.pages) && siteData.pages.length > 0
      ? siteData.pages.map((page: PageConfig) => ({
          ...page,
          path: normalizePagePath(page.path),
        }))
      : [];
  const home = resolveHomePage(pages);
  return home ? normalizePagePath(home.path) : "/";
}
