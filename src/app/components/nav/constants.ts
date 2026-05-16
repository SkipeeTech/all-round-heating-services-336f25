/**
 * Global scale for nav bar chrome (links, logo box, icons, touch targets).
 * Keeps all three nav variants visually consistent.
 */
export const NAV_ELEMENT_SCALE = 1.3;

export function navScaledPx(basePx: number): number {
  return Math.round(basePx * NAV_ELEMENT_SCALE);
}

/** Props for `NavLogo` in the site header */
export const NAV_LOGO_DIMS = {
  size: navScaledPx(47),
  containerHeight: navScaledPx(68),
  imageWidth: navScaledPx(260),
} as const;

/**
 * When the nav is compact (scrolled), logo box scales to match the slimmer bar.
 * Same ratio as NavVariant1 header height: md:h 100px → 84px.
 */
export const NAV_LOGO_COMPACT_SCALE = 0.84;
