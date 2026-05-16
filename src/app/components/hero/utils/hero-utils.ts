/**
 * Utility functions for Hero components
 */

import { optimizeUnsplashUrl } from "../../../utils/optimizeUnsplashUrl";

/** Real photo fallback for hero (plumber/trades). */
const DEFAULT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=800&auto=format&fit=crop&q=80";

/**
 * Returns the default fallback hero image URL
 */
export function getDefaultHeroImage(): string {
  return optimizeUnsplashUrl(DEFAULT_HERO_IMAGE, "atf");
}

/**
 * Returns hero image URL with fallback. Prefers a real photo when the given URL
 * looks like an icon/placeholder (e.g. contains "icon" or small dimensions).
 */
export function getHeroImageSrc(heroImageUrl?: string): string {
  if (!heroImageUrl) return getDefaultHeroImage();
  const u = heroImageUrl.toLowerCase();
  if (u.includes("icon") || u.includes("placeholder") || u.includes("480w")) {
    return getDefaultHeroImage();
  }
  return optimizeUnsplashUrl(heroImageUrl, "atf");
}

/**
 * Calculates typography size with multiplier
 * Used for calc() expressions like calc(${size} * 1.3)
 */
export function calculateTypographySize(baseSize: string, multiplier: number): string {
  // Extract numeric value from size string (e.g., "56px" -> 56)
  const match = baseSize.match(/(\d+(?:\.\d+)?)/);
  if (!match) return baseSize;
  
  const numericValue = parseFloat(match[1]);
  const unit = baseSize.replace(match[1], '');
  const calculated = numericValue * multiplier;
  
  return `calc(${baseSize} * ${multiplier})`;
}

