/**
 * DynamicPage Component
 * Renders a page based on PageConfig, dynamically rendering sections in order
 */

import React, { Suspense } from "react";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { SectionRenderer } from "@/app/components/SectionRenderer";
import { Button } from "@/app/components/Button";
import { prepareAppData } from "@/app/utils/app-data";
import { partitionSectionsThroughHero } from "@/app/utils/section-partition";
import { useIdlePhase2Render } from "@/app/hooks/useIdlePhase2Render";
import type { PageConfig } from "@/app/types/variant-config";

interface DynamicPageProps {
  pageConfig: PageConfig;
}

export function DynamicPage({ pageConfig }: DynamicPageProps) {
  const { siteData, styleVars } = prepareAppData();
  const showRestBelowHero = useIdlePhase2Render();

  const sectionsToRender = pageConfig.sections.filter(
    (sectionId) =>
      sectionId !== "sliderTestimonials" ||
      siteData?.sliderTestimonialsEnabled !== false
  );

  const navSectionIndex = sectionsToRender.indexOf("nav");
  const { sync, async: asyncSections } =
    partitionSectionsThroughHero(sectionsToRender);

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      {sync.map((sectionId, index) => {
        const isFirstContentSection =
          navSectionIndex >= 0 &&
          index === navSectionIndex + 1 &&
          (sectionId === "about" || sectionId === "contact");
        return (
          <SectionRenderer
            key={`${sectionId}-${index}`}
            sectionId={sectionId}
            siteData={siteData}
            Button={Button}
            isFirstContentSection={isFirstContentSection}
          />
        );
      })}
      {showRestBelowHero ? (
        <Suspense fallback={null}>
          {asyncSections.map((sectionId, index) => {
            const globalIndex = index + sync.length;
            const isFirstContentSection =
              navSectionIndex >= 0 &&
              globalIndex === navSectionIndex + 1 &&
              (sectionId === "about" || sectionId === "contact");
            return (
              <SectionRenderer
                key={`${sectionId}-${globalIndex}`}
                sectionId={sectionId}
                siteData={siteData}
                Button={Button}
                isFirstContentSection={isFirstContentSection}
              />
            );
          })}
        </Suspense>
      ) : null}
    </PageLayout>
  );
}
