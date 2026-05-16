/**
 * VARIANT 1: CENTERED STACKED HERO (Variant 4 from hero_vars)
 * Structure: Centered layout with stacked elements (text → button → image)
 */

import React from "react";
import { useHeroData } from "../hooks/useHeroData";
import { HeroHeadline } from "../components/HeroHeadline";
import { HeroSubhead } from "../components/HeroSubhead";
import { HeroCTAs } from "../components/HeroCTAs";
import { SectionContainer } from "../../layouts/SectionContainer";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import type { HeroVariantProps } from "../types";

export function HeroVariant1({ siteData, Button }: HeroVariantProps) {
  const {
    headline,
    subhead,
    cta1,
    cta2,
    heroImageSrc,
    spacing,
    gridMaxWidth,
    microVariations,
  } = useHeroData(siteData);

  // Section-level design tokens for HERO
  const heroSectionTokens = siteData.sectionTokens?.hero || {};
  const heroStyleVars: React.CSSProperties = {
    "--bg": heroSectionTokens.backgroundColor || undefined,
    "--text": heroSectionTokens.textColor || undefined,
    "--font-family": heroSectionTokens.fontFamily || undefined,
    "--font-weight": heroSectionTokens.fontWeight
      ? String(heroSectionTokens.fontWeight)
      : undefined,
    "--accent": heroSectionTokens.primaryColor || undefined,
    "--accent2": heroSectionTokens.secondaryColor || undefined,
  } as React.CSSProperties;

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden !mb-0 !pt-0 !pb-0"
      style={{
        ...heroStyleVars,
        // paddingBottom: "0px",
        // marginBottom: "0px",
        paddingTop: "0px",
        minHeight: "calc(100svh - var(--sk-fixed-header-height, 4rem))",
      }}
    >
      <div className="absolute inset-0 z-0">
        <ResponsiveCmsImage
          src={heroImageSrc}
          alt=""
          className="h-full w-full object-cover"
          sizes="100vw"
          disableFadeIn
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
      </div>
      {/* Dark overlay for readability on top of the hero image */}
      <div className="absolute inset-0 z-0 bg-black/30" aria-hidden />

      {/* Full-height wrapper to center content in viewport */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <SectionContainer
          siteData={siteData}
          maxWidth={gridMaxWidth}
          background="transparent"
          marginBottom={false}
        >
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-5 py-0 text-center text-white md:gap-6">
            <div className="flex flex-col gap-3">
              <HeroHeadline
                headline={headline}
                spacing={spacing.md}
                multiplier={1}
                className="text-white !text-3xl sm:!text-4xl md:!text-5xl lg:!text-6xl xl:!text-7xl"
              />
              <HeroSubhead
                subhead={subhead}
                spacing={spacing.lg}
                className="text-white/90 !text-lg sm:!text-xl md:!text-[1.5rem] lg:!text-[1.8rem] xl:!text-[2.25rem]"
              />
            </div>

            <div className="flex flex-col items-center gap-4">
              <HeroCTAs
                cta1={cta1}
                cta2={cta2}
                ctaOrder={microVariations.ctaOrder}
                Button={Button}
                siteData={siteData}
              />
            </div>
          </div>
        </SectionContainer>
      </div>
    </section>
  );
}
