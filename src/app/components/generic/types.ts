/**
 * Type definitions for Generic component system
 */

import type { SpacingTokens } from "../hero/types";

export interface GenericSectionItem {
  id?: string;
  title: string;
  description: string;
  ctaText: string;
  ctaLink?: string;
  /** When set, CTA uses type/target (scroll, booking, tel, external, email) instead of ctaLink. */
  ctaType?: string;
  ctaTarget?: string;
  backgroundImageUrl: string;
  variant?: number; // 0, 1, or 2 for 3 variants
  features?: Array<{ title: string }>; // Optional bullet list (e.g. for GenericVariant2)
  pageId?: string; // Optional: filter sections by page ID (e.g., "home", "services")
  insertAfterSectionId?: string; // Single-page: section ID after which to render (e.g. "hero"); empty = in default Generic block
}

export interface GenericData {
  // Generic sections array
  genericSections: GenericSectionItem[];

  spacing: SpacingTokens;

  // Variant Controls
  sectionIndices: {
    nav: number;
    hero: number;
    about: number;
    services: number;
    contact: number;
    footer: number;
  };
}

export interface GenericProps {
  siteData: any;
}

export interface GenericVariantProps {
  section: GenericSectionItem;
  anchorId?: string;
  Button?: any;
  /** When ctaType is set, called instead of using ctaLink. */
  onCtaClick?: (section: GenericSectionItem) => void;
  /** When ctaType is unset and ctaLink is a hash, smooth-scroll via shared offset (single-page). */
  onFallbackCtaClick?: (section: GenericSectionItem) => void;
}
