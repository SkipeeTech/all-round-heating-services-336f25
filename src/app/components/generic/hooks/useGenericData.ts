/**
 * Hook to extract and normalize generic sections data from siteData
 */

import type { GenericData } from '../types';
import { optimizeUnsplashUrl } from '../../../utils/optimizeUnsplashUrl';

const DEFAULT_GENERIC_BG =
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1920&auto=format&fit=crop&q=80';

export function useGenericData(siteData: any): GenericData {
  // Extract variant controls
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  // Extract generic sections array (pass through pageId and insertAfterSectionId for filtering/positioning)
  const genericSections = (siteData.genericSections || []).map((section: any, index: number) => ({
    id: section.id || `generic-${index}`,
    title: section.title || '',
    description: section.description || '',
    ctaText: section.ctaText || 'Learn More',
    ctaLink: section.ctaLink || '#',
    ctaType: section.ctaType,
    ctaTarget: section.ctaTarget,
    backgroundImageUrl: optimizeUnsplashUrl(
      section.backgroundImageUrl || DEFAULT_GENERIC_BG,
      'below'
    ),
    variant: section.variant !== undefined ? section.variant % 3 : 0,
    features: (() => {
      if (Array.isArray(section.features)) {
        return section.features.map((f: any) => ({ title: typeof f === 'string' ? f : (f?.title ?? '') }));
      }
      if (typeof section.features === 'string' && section.features.trim()) {
        return section.features
          .split('\n')
          .filter((line: string) => line.trim().length > 0)
          .map((line: string) => ({ title: line.trim() }));
      }
      return [];
    })(),
    pageId: section.pageId,
    insertAfterSectionId: section.insertAfterSectionId,
  }));

  const spacing = {
    xs: '6px',
    sm: '12px',
    md: '18px',
    lg: '24px',
    xl: '36px',
    xxl: '60px',
  };

  return {
    genericSections,
    spacing,
    sectionIndices,
  };
}
