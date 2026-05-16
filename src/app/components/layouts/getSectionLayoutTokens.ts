export type SectionLayoutTokens = {
  /**
   * Desktop px values coming from CMS (global + optional per-section overrides).
   * These are then converted into responsive paddings/margins inside `SectionContainer`.
   */
  sectionPaddingYDesktopPx: number;
  sectionGapYDesktopPx: number;
  containerPaddingXDesktopPx: number;
};

const DEFAULT_TOKENS: SectionLayoutTokens = {
  // Matches current template defaults when translating into responsive CSS rules.
  sectionPaddingYDesktopPx: 64, // md:py-16
  sectionGapYDesktopPx: 160, // lg:mb-40
  containerPaddingXDesktopPx: 160, // lg:px-40
};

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

/**
 * Merge global + per-section overrides from `siteData.layout`.
 * Returns `null` when no `siteData.layout` exists so variants can preserve legacy markup.
 */
export function getSectionLayoutTokens(
  sectionId: string,
  siteData: any
): SectionLayoutTokens | null {
  const layout = siteData?.layout;
  if (!layout) return null;

  const overrides = (layout.sectionOverrides ?? {}) as Record<
    string,
    Partial<SectionLayoutTokens>
  >;
  const sectionOverrides = overrides[sectionId] ?? {};

  const rawPadding =
    toFiniteNumber(sectionOverrides.sectionPaddingYDesktopPx) ??
    toFiniteNumber(layout.sectionPaddingYDesktopPx) ??
    DEFAULT_TOKENS.sectionPaddingYDesktopPx;

  const rawGap =
    toFiniteNumber(sectionOverrides.sectionGapYDesktopPx) ??
    toFiniteNumber(layout.sectionGapYDesktopPx) ??
    DEFAULT_TOKENS.sectionGapYDesktopPx;

  const rawContainer =
    toFiniteNumber(sectionOverrides.containerPaddingXDesktopPx) ??
    toFiniteNumber(layout.containerPaddingXDesktopPx) ??
    DEFAULT_TOKENS.containerPaddingXDesktopPx;

  return {
    sectionPaddingYDesktopPx: clamp(rawPadding, 24, 220),
    sectionGapYDesktopPx: clamp(rawGap, 16, 260),
    containerPaddingXDesktopPx: clamp(rawContainer, 0, 220),
  };
}

