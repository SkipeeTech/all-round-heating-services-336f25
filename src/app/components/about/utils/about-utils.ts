/**
 * Utility functions for About components
 */

import type { ValueItem, ProcessStep } from "../types";
import { optimizeUnsplashUrl } from "../../../utils/optimizeUnsplashUrl";

/**
 * Returns default 4 core values
 */
export function getDefaultCoreValues(): ValueItem[] {
  return [
    {
      title: "Quality First",
      desc: "Every project meets our rigorous standards",
      number: "01",
    },
    {
      title: "Clear Communication",
      desc: "You always know what to expect",
      number: "02",
    },
    {
      title: "Long-Term Thinking",
      desc: "We build relationships, not transactions",
      number: "03",
    },
    {
      title: "Continuous Improvement",
      desc: "Always learning, always evolving",
      number: "04",
    },
  ];
}

/**
 * Returns default 4-step process
 */
export function getDefaultProcessSteps(): ProcessStep[] {
  return [
    { title: "Discovery", desc: "We listen to understand your needs" },
    { title: "Planning", desc: "Clear roadmap and expectations" },
    { title: "Execution", desc: "Professional work with updates" },
    { title: "Follow-Up", desc: "Support that lasts" },
  ];
}

/**
 * Returns about image URL with fallback
 */
export function getAboutImageUrl(imageUrl?: string): string {
  if (imageUrl) {
    return optimizeUnsplashUrl(imageUrl, "below");
  }
  // Fallback to Unsplash - different image for About section
  // Using a professional team/business image
  return optimizeUnsplashUrl(
    `https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=900&fit=crop&q=80`,
    "below"
  );
}
