/**
 * Main Footer Router Component
 * Routes to the correct footer variant based on sectionIndices.footer
 */

import React from 'react';
import { FooterVariant0 } from './variants/FooterVariant0';
import { FooterVariant1 } from './variants/FooterVariant1';
import { FooterVariant2 } from './variants/FooterVariant2';
import type { FooterProps } from './types';

const FOOTER_VARIANT_COUNT = 3;

export function Footer({ siteData }: FooterProps) {
  // Extract footer variant index from siteData
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  // Modulo wrapping to guarantee 0-2 range
  const index = sectionIndices.footer % FOOTER_VARIANT_COUNT;

  // Route to correct variant component
  switch (index) {
    case 0:
      return <FooterVariant0 siteData={siteData} />;
    case 1:
      return <FooterVariant1 siteData={siteData} />;
    case 2:
      return <FooterVariant2 siteData={siteData} />;
    default:
      console.error(`[FOOTER ERROR] Invalid variant index: ${index}. Expected 0-2.`);
      return <FooterVariant0 siteData={siteData} />;
  }
}

