/**
 * Utility functions for navigation components
 */

import type { NavLinkItem } from "../types";

/**
 * Generate static navigation links (fallback when pages[] is not available)
 */
export function getNavLinks(includeHome: boolean = false): NavLinkItem[] {
  const links: NavLinkItem[] = [];

  if (includeHome) {
    links.push({ label: "Home", to: "/" });
  }

  links.push(
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Our Team", to: "/team" },
    { label: "Contact", to: "/contact" }
  );

  return links;
}

/**
 * Generate navigation links from siteData.pages only.
 * Returns [] when pages is missing or not an array (no default nav links).
 * When servicesDropdown.useDropdown is false, dropdown items are not excluded and appear as normal nav links.
 */
export function getNavLinksFromSiteData(
  siteData: any,
  includeHome: boolean = false
): NavLinkItem[] {
  const explicitNav = siteData?.navigation?.items;
  if (Array.isArray(explicitNav) && explicitNav.length > 0) {
    const links: NavLinkItem[] = [];
    for (const item of explicitNav) {
      const href = typeof item?.href === "string" ? item.href.trim() : "";
      const label = typeof item?.label === "string" ? item.label.trim() : "";
      if (!href || !label) continue;
      const isHome = href === "/";
      if (isHome && !includeHome) continue;
      links.push({ label, to: href });
    }
    return links;
  }

  const pages = Array.isArray(siteData?.pages) ? siteData.pages : null;

  const servicesDropdown = siteData?.servicesDropdown;
  const useDropdown = servicesDropdown?.useDropdown !== false;
  const dropdownItems: string[] =
    useDropdown && Array.isArray(servicesDropdown?.items)
      ? servicesDropdown.items
          .map((item: any) => (typeof item?.href === "string" ? item.href : null))
          .filter((href: string | null): href is string => !!href)
      : [];
  const dropdownLabel: string | undefined = servicesDropdown?.label;

  if (!pages || pages.length === 0) {
    return [];
  }

  // Never use page titles when navigation.items exists (even if empty after filtering).
  if (siteData?.navigation?.items != null) {
    return [];
  }

  const links: NavLinkItem[] = [];

  for (const page of pages) {
    if (!page || !page.path || !page.title) continue;

    const isHome = page.path === "/";
    if (isHome && !includeHome) continue;

    const isInServicesDropdown = dropdownItems.includes(page.path);
    const isServicesTrigger =
      dropdownLabel && page.title === dropdownLabel && page.path === "/services";
    if (isInServicesDropdown && !isServicesTrigger) continue;

    links.push({
      label: page.title,
      to: page.path,
    });
  }

  return links;
}

/**
 * Get default navigation links (without Home)
 */
export function getDefaultNavLinks(): NavLinkItem[] {
  return getNavLinks(false);
}

/**
 * Get full navigation links (with Home)
 */
export function getFullNavLinks(): NavLinkItem[] {
  return getNavLinks(true);
}

/**
 * Get default navigation links (without Home) using siteData.pages
 */
export function getDefaultNavLinksFromSiteData(siteData: any): NavLinkItem[] {
  return getNavLinksFromSiteData(siteData, false);
}

/**
 * Get full navigation links (with Home) using siteData.pages
 */
export function getFullNavLinksFromSiteData(siteData: any): NavLinkItem[] {
  return getNavLinksFromSiteData(siteData, true);
}
