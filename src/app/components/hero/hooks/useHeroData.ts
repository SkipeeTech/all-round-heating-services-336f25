/**
 * Hook to extract and normalize hero data from siteData
 */

import { getIndustryIcons } from '@/app/utils/industry-icons';
import { getHeroImageSrc } from '../utils/hero-utils';
import type { HeroData } from '../types';

export function useHeroData(siteData: any): HeroData {
  // Extract variant controls
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };
  
  const microVariations = siteData.microVariations || {
    textAlign: "left",
    ctaOrder: "primary-secondary",
    accentPosition: "top",
    mediaPosition: "left",
    emphasis: "balanced",
    imageLayout: "single",
  };

  // Extract content
  const headline =
    siteData.headline ||
    siteData.tagline ||
    `${siteData.businessName || "Your Business"}\nProfessional Services`;
  
  const subhead =
    (typeof siteData.heroDescription === "string" && siteData.heroDescription.trim()) ||
    siteData.subhead ||
    siteData.tagline ||
    "Quality service you can trust";
  
  const subtitle = siteData.location || siteData.subtitle || "";
  const cta1 = siteData.heroCtas?.[0]?.label ?? siteData.cta1 ?? siteData.ctaText ?? "Get Free Quote";
  const cta2 = siteData.heroCtas?.[1]?.label ?? siteData.cta2 ?? "Learn More";
  const trustItems = Array.isArray(siteData.trustItems) ? siteData.trustItems : [];
  const services = siteData.services || [];

  // Get hero image
  const heroImageSrc = getHeroImageSrc(siteData.heroImageUrl);

  const iconNames = getIndustryIcons(siteData.businessName || "");

  const spacing = {
    xs: "6px",
    sm: "12px",
    md: "18px",
    lg: "24px",
    xl: "36px",
    xxl: "60px",
  };

  const gridMaxWidth = "1280px";

  return {
    headline,
    subhead,
    subtitle,
    cta1,
    cta2,
    trustItems,
    services,
    heroImageSrc,
    iconNames,
    spacing,
    gridMaxWidth,
    sectionIndices,
    microVariations,
  };
}

