/**
 * Hook to extract and normalize slider images data from siteData
 */

import { optimizeUnsplashUrl } from "../../../utils/optimizeUnsplashUrl";
import type { SliderImagesData } from "../types";

/** Coerce a value to string; handles object with .url (e.g. upload response). */
function toSliderString(value: unknown): string {
  if (typeof value === "string") return value;
  if (value != null && typeof value === "object" && "url" in value && typeof (value as { url: unknown }).url === "string") {
    return (value as { url: string }).url;
  }
  return "";
}

export function useSliderImagesData(siteData: any): SliderImagesData {
  const sliderImages = (siteData.sliderImages || []).map((item: any, index: number) => ({
    id: item.id || `slide-${index}`,
    imageUrl: optimizeUnsplashUrl(
      toSliderString(item.imageUrl ?? item.image_url),
      "sliderAtf"
    ),
    caption: toSliderString(item.caption),
    link: toSliderString(item.link),
  }));

  const typography = {
    h1: siteData.typographyH1 || { size: "56px", weight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" },
    h2: siteData.typographyH2 || { size: "48px", weight: 700, lineHeight: 1.2, letterSpacing: "-0.01em" },
    h3: siteData.typographyH3 || { size: "32px", weight: 600, lineHeight: 1.3, letterSpacing: "0em" },
    h4: siteData.typographyH4 || { size: "24px", weight: 600, lineHeight: 1.4, letterSpacing: "0em" },
    body: siteData.typographyBody || { size: "16px", weight: 400, lineHeight: 1.6 },
    bodyLarge: siteData.typographyBodyLarge || { size: "18px", weight: 400, lineHeight: 1.6 },
    label: siteData.typographyLabel || { size: "13px", weight: 600, letterSpacing: "0.05em", transform: "uppercase" },
  };

  const spacing = {
    xs: siteData.spacingXs || "6px",
    sm: siteData.spacingSm || "12px",
    md: siteData.spacingMd || "18px",
    lg: siteData.spacingLg || "24px",
    xl: siteData.spacingXl || "36px",
    xxl: siteData.spacingXxl || "60px",
  };

  return {
    sliderImages,
    sliderImagesSectionTitle: siteData.sliderImagesSectionTitle || "Gallery",
    sliderImagesSectionSubtitle: siteData.sliderImagesSectionSubtitle || "IMAGES",
    typography,
    spacing,
  };
}
