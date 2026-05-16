/**
 * Main SliderImages component - single variant
 */

import React from "react";
import { SliderImagesVariant0 } from "./variants/SliderImagesVariant0";
import type { SliderImagesProps } from "./types";

export function SliderImages({ siteData }: SliderImagesProps) {
  return <SliderImagesVariant0 siteData={siteData} />;
}

export default SliderImages;
