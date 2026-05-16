type LayoutTokens = {
  sectionPaddingYDesktopPx: number;
  sectionGapYDesktopPx: number;
  containerPaddingXDesktopPx: number;
};

type LayoutOverride = Partial<LayoutTokens>;

const DEFAULT_TOKENS: LayoutTokens = {
  sectionPaddingYDesktopPx: 64,
  sectionGapYDesktopPx: 160,
  containerPaddingXDesktopPx: 160,
};

const SECTION_IDS = [
  "hero",
  "about",
  "services",
  "guidedFlow",
  "testimonials",
  "accreditations",
  "sliderImages",
  "sliderTestimonials",
  "contact",
  "team",
  "location",
  "generic",
  "projects",
  "footer",
] as const;

function toFiniteNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    if (Number.isFinite(n)) return n;
  }
  return undefined;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function getTokensForSection(layout: any, sectionId: string): LayoutTokens {
  const sectionOverrides = (layout?.sectionOverrides?.[sectionId] ?? {}) as LayoutOverride;

  const rawPadding =
    toFiniteNumber(sectionOverrides.sectionPaddingYDesktopPx) ??
    toFiniteNumber(layout?.sectionPaddingYDesktopPx) ??
    DEFAULT_TOKENS.sectionPaddingYDesktopPx;
  const rawGap =
    toFiniteNumber(sectionOverrides.sectionGapYDesktopPx) ??
    toFiniteNumber(layout?.sectionGapYDesktopPx) ??
    DEFAULT_TOKENS.sectionGapYDesktopPx;
  const rawContainer =
    toFiniteNumber(sectionOverrides.containerPaddingXDesktopPx) ??
    toFiniteNumber(layout?.containerPaddingXDesktopPx) ??
    DEFAULT_TOKENS.containerPaddingXDesktopPx;

  return {
    sectionPaddingYDesktopPx: clamp(rawPadding, 24, 220),
    sectionGapYDesktopPx: clamp(rawGap, 16, 260),
    containerPaddingXDesktopPx: clamp(rawContainer, 0, 220),
  };
}

function selectorForSection(sectionId: string): string {
  if (sectionId === "generic") {
    return '#PAGE > [id="generic"], #PAGE > [id^="generic-"], #PAGE > [id^="single-page-"]';
  }
  return `#PAGE > [id="${sectionId}"]`;
}

/**
 * Build centralized layout CSS so all variants (including hardcoded ones)
 * honor CMS global/per-section spacing controls.
 */
export function generateLayoutRuntimeStyles(siteData: any): string {
  const layout = siteData?.layout;
  if (!layout) return "";

  // Temporary debug to verify CMS layout propagation on deployed builds.
  // Remove after confirming the sliders affect spacing on production.
  // eslint-disable-next-line no-console
  console.debug("[layout-runtime-styles] siteData.layout:", layout);

  let baseRules = "";
  let mdRules = "";
  let lgRules = "";
  let smRules = "";

  for (const sectionId of SECTION_IDS) {
    const tokens = getTokensForSection(layout, sectionId);
    const selector = selectorForSection(sectionId);

    const padYBase = Math.round(tokens.sectionPaddingYDesktopPx * 0.75);
    const padYMd = Math.round(tokens.sectionPaddingYDesktopPx);
    const gapYBase = Math.round(tokens.sectionGapYDesktopPx * 0.6);
    const gapYMd = Math.round(tokens.sectionGapYDesktopPx * 0.8);
    const gapYLg = Math.round(tokens.sectionGapYDesktopPx);
    const xBase = Math.round(tokens.containerPaddingXDesktopPx * 0.2);
    const xSm = Math.round(tokens.containerPaddingXDesktopPx * 0.3);
    const xMd = Math.round(tokens.containerPaddingXDesktopPx * 0.5);
    const xLg = Math.round(tokens.containerPaddingXDesktopPx);

    baseRules += `${selector}{margin-bottom:${gapYBase}px !important;padding-top:${padYBase}px !important;padding-bottom:${padYBase}px !important;padding-left:${xBase}px !important;padding-right:${xBase}px !important;}`;
    smRules += `${selector}{padding-left:${xSm}px !important;padding-right:${xSm}px !important;}`;
    mdRules += `${selector}{margin-bottom:${gapYMd}px !important;padding-top:${padYMd}px !important;padding-bottom:${padYMd}px !important;padding-left:${xMd}px !important;padding-right:${xMd}px !important;}`;
    lgRules += `${selector}{margin-bottom:${gapYLg}px !important;padding-left:${xLg}px !important;padding-right:${xLg}px !important;}`;
  }

  // Never push trailing whitespace into output so snapshots stay stable.
  return `${baseRules}@media (min-width:640px){${smRules}}@media (min-width:768px){${mdRules}}@media (min-width:1024px){${lgRules}}`;
}

