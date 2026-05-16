/**
 * Main Generic component
 * Renders multiple generic section instances from array
 */

import React, { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGenericData } from './hooks/useGenericData';
import { GenericVariant0 } from './variants/GenericVariant0';
import { GenericVariant1 } from './variants/GenericVariant1';
import { GenericVariant2 } from './variants/GenericVariant2';
import { useBookingData } from '../booking/hooks/useBookingData';
import { handleCtaAction } from '../../utils/cta-handler';
import { scrollToSectionById } from '../../utils/scroll-to-section';
import { resolveGenericAnchorIds } from '../../utils/generic-anchor-id';
import type { GenericProps, GenericSectionItem } from './types';

export function Generic({ siteData }: GenericProps) {
  const { genericSections } = useGenericData(siteData);
  const genericAnchorIds = resolveGenericAnchorIds(genericSections);
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);
  const pageMode = siteData?.pageMode || 'single';

  const onCtaClick = useCallback(
    (section: GenericSectionItem) => {
      handleCtaAction({
        siteData,
        cta: {
          label: section.ctaText,
          type: section.ctaType,
          target: section.ctaTarget,
        },
        navigate,
        isBookingEnabled: bookingData.isEnabled,
      });
    },
    [siteData, navigate, bookingData.isEnabled]
  );

  const onFallbackCtaClick = useCallback((section: GenericSectionItem) => {
    scrollToSectionById(section.ctaLink || "#");
  }, []);

  // Get current page ID from path (e.g., "/" -> "home", "/services" -> "services")
  const currentPath = location.pathname;
  const currentPageId = currentPath === '/' ? 'home' : currentPath.slice(1); // Remove leading slash

  // Return null if no sections
  if (!genericSections || genericSections.length === 0) {
    return null;
  }

  // Filter sections by pageId if specified, otherwise show all
  let filteredSections = genericSections.filter(section => {
    // If pageId is not specified, show on all pages
    if (!section.pageId) {
      return true;
    }
    // Otherwise, only show on matching page
    return section.pageId === currentPageId;
  });

  // Single-page mode: only show sections that belong in the default "generic" block
  // (sections with insertAfterSectionId set are rendered by GenericSingleSection at their position)
  if (pageMode === 'single') {
    filteredSections = filteredSections.filter(
      section => !section.insertAfterSectionId || section.insertAfterSectionId === 'generic'
    );
  }

  if (filteredSections.length === 0) {
    return null;
  }

  return (
    <>
      {filteredSections.map((section, index) => {
        const variant = section.variant !== undefined ? section.variant % 3 : 0;
        const key = section.id || `generic-section-${index}`;
        const originalIndex = genericSections.indexOf(section);
        const anchorId =
          originalIndex >= 0
            ? genericAnchorIds[originalIndex]
            : section.id || `generic-${index + 1}`;

        switch (variant) {
          case 0:
            return (
              <GenericVariant0
                key={key}
                section={section}
                anchorId={anchorId}
                onCtaClick={onCtaClick}
                onFallbackCtaClick={onFallbackCtaClick}
              />
            );
          case 1:
            return (
              <GenericVariant1
                key={key}
                section={section}
                anchorId={anchorId}
                onCtaClick={onCtaClick}
                onFallbackCtaClick={onFallbackCtaClick}
              />
            );
          case 2:
            return (
              <GenericVariant2
                key={key}
                section={section}
                anchorId={anchorId}
                onCtaClick={onCtaClick}
                onFallbackCtaClick={onFallbackCtaClick}
              />
            );
          default:
            return (
              <GenericVariant0
                key={key}
                section={section}
                anchorId={anchorId}
                onCtaClick={onCtaClick}
                onFallbackCtaClick={onFallbackCtaClick}
              />
            );
        }
      })}
    </>
  );
}

export default Generic;
