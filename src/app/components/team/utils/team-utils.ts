/**
 * Utility functions for Team components
 */

import { optimizeUnsplashUrl } from '../../../utils/optimizeUnsplashUrl';

export function getTeamMemberImageUrl(imageUrl?: string, index: number = 0): string {
  if (imageUrl) {
    return optimizeUnsplashUrl(imageUrl, 'below');
  }
  // Fallback to Unsplash with index-based variation
  return optimizeUnsplashUrl(
    `https://images.unsplash.com/photo-${1500000000000 + index * 100000000}?w=400&h=500&fit=crop&q=80`,
    'below'
  );
}

