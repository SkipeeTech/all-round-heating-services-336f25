/**
 * Utility functions for Services components
 */

import type { Service } from '../types';
import { optimizeUnsplashUrl } from '../../../utils/optimizeUnsplashUrl';

/**
 * Returns service image URL with fallback
 */
export function getServiceImageUrl(service: Service, index: number): string {
  if (service.imageUrl) {
    return optimizeUnsplashUrl(service.imageUrl, 'below');
  }
  // Fallback to Unsplash with index-based variation
  return optimizeUnsplashUrl(
    `https://images.unsplash.com/photo-${1500000000000 + index * 100000000}?w=600&h=400&fit=crop&q=80`,
    'below'
  );
}

/**
 * Truncates text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + '...';
}

/**
 * Returns icon component for service
 */
export function getServiceIcon(
  service: Service,
  iconNames: { primary: any[] },
  index: number
): any {
  // If service has icon string, try to resolve it (future enhancement)
  // For now, use iconNames.primary array
  return iconNames.primary[index % iconNames.primary.length];
}

