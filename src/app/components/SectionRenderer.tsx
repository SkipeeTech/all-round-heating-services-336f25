/**
 * SectionRenderer — maps section IDs to components.
 * Nav + hero stay synchronous for LCP; other sections are React.lazy chunks.
 */

import React from "react";
import { Nav as NavVariants } from "./NavVariants";
import { Hero } from "./hero/Hero";
import { Button } from "./Button";
import { FixedHeaderSpacer } from "./layouts/FixedHeaderSpacer";
import { DeferredMount } from "./DeferredMount";
import {
  LAZY_SECTION_COMPONENTS,
  VIEWPORT_DEFERRED_MIN_HEIGHT,
  VIEWPORT_DEFERRED_SECTION_IDS,
  lazyGenericSingleSection,
} from "./sectionLazyComponents";

interface SectionRendererProps {
  sectionId: string;
  siteData: any;
  Button?: any;
  /** When true (multi-page, About/Contact as first content under Nav), add top padding */
  isFirstContentSection?: boolean;
}

function renderLazyGenericSingle(
  singleSectionId: string,
  siteData: any
): React.ReactElement {
  const Comp = lazyGenericSingleSection;
  return (
    <Comp siteData={siteData} sectionId={singleSectionId} />
  );
}

function renderLazySectionBody(
  sectionId: string,
  siteData: any,
  _ButtonComponent: any,
  isFirstContentSection: boolean
): React.ReactElement | null {
  const Component = LAZY_SECTION_COMPONENTS[sectionId];
  if (!Component) return null;

  if (sectionId === "about" || sectionId === "contact") {
    return (
      <Component
        siteData={siteData}
        isFirstContentSection={isFirstContentSection}
      />
    );
  }

  return <Component siteData={siteData} />;
}

/**
 * Renders a section component based on its ID
 */
export function SectionRenderer({
  sectionId,
  siteData,
  Button: ButtonComponent,
  isFirstContentSection = false,
}: SectionRendererProps) {
  if (sectionId.startsWith("generic:")) {
    const singleSectionId = sectionId.slice("generic:".length);
    const inner = renderLazyGenericSingle(singleSectionId, siteData);
    return (
      <DeferredMount defer minHeight="240px">
        {inner}
      </DeferredMount>
    );
  }

  if (sectionId === "nav") {
    return (
      <>
        <NavVariants
          siteData={siteData}
          Button={ButtonComponent || Button}
        />
        <FixedHeaderSpacer />
      </>
    );
  }

  if (sectionId === "hero") {
    return (
      <Hero siteData={siteData} Button={ButtonComponent || Button} />
    );
  }

  const inner = renderLazySectionBody(
    sectionId,
    siteData,
    ButtonComponent,
    isFirstContentSection
  );

  if (!inner) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[SectionRenderer] Unknown section ID: ${sectionId}`);
    }
    return null;
  }

  const defer = VIEWPORT_DEFERRED_SECTION_IDS.has(sectionId);
  const minH = VIEWPORT_DEFERRED_MIN_HEIGHT[sectionId] ?? "220px";

  return (
    <DeferredMount defer={defer} minHeight={minH}>
      {inner}
    </DeferredMount>
  );
}

/**
 * Get list of available section IDs
 */
export function getAvailableSectionIds(): string[] {
  return [
    "nav",
    "hero",
    ...Object.keys(LAZY_SECTION_COMPONENTS),
    "generic",
  ];
}

/**
 * Check if a section ID is valid
 */
export function isValidSectionId(sectionId: string): boolean {
  if (sectionId.startsWith("generic:")) return true;
  return (
    sectionId === "nav" ||
    sectionId === "hero" ||
    sectionId in LAZY_SECTION_COMPONENTS
  );
}
