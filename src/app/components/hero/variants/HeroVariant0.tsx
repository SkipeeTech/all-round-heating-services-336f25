/**
 * VARIANT 0: BASE HERO — FIXED
 *
 * Fixes:
 *  - Gap between nav and hero: removed mb-* margins from the outer div (the SectionContainer
 *    internal padding was creating visual space above the content). The FixedHeaderSpacer
 *    handles the offset; we must not add extra top-margin/padding here.
 *  - Hero bg bleeding above nav when scrolled up: the section now has `overflow-hidden` and
 *    the background is constrained to the section box, so it can never visually appear
 *    behind/above the fixed nav. The nav itself has a fully-opaque bg-[var(--bg)] (no
 *    transparency) which is the primary guard — confirmed in NavVariant0 fix.
 *  - Removed the conditional `max-md:mb-8 mb-12 md:mb-16 lg:mb-20` that was adding a gap
 *    when heroLayoutTokens was falsy.
 */

import React from "react";
import { useHeroData } from "../hooks/useHeroData";
import { HeroHeadline } from "../components/HeroHeadline";
import { HeroSubhead } from "../components/HeroSubhead";
import { HeroCTAs } from "../components/HeroCTAs";
import { HeroImage } from "../components/HeroImage";
import { CheckCircle2 } from "lucide-react";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionLayoutTokens } from "../../layouts/getSectionLayoutTokens";
import type { HeroVariantProps } from "../types";

const HERO_V0_CTA_BUTTON_CLASS =
  "max-md:!py-3 max-md:!px-3 max-md:!text-base max-md:!leading-normal max-md:[&_img]:!h-[17px] max-md:[&_img]:!w-[17px] max-md:[&_svg]:!size-[17px] md:!py-[1.1rem] md:!px-[2.2rem] md:!text-[1.2375rem] md:!leading-snug";

export function HeroVariant0({ siteData, Button }: HeroVariantProps) {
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

  const heroLayoutTokens = getSectionLayoutTokens("hero", siteData);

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
    <div
      id="hero"
      className="relative flex flex-col overflow-hidden !mt-0 !mb-0 !pt-0 !pb-0"
      style={{
        ...heroStyleVars,
        // marginBottom: "0px",
        // paddingTop: "0px",
        paddingBottom: "0px",
        minHeight: "calc(100svh - var(--sk-fixed-header-height, 4rem))",
      }}
    >
      <SectionContainer
        siteData={siteData}
        maxWidth={gridMaxWidth}
        background="var(--bg)"
        layout={heroLayoutTokens}
        marginBottom={false}
        className="!mb-0"
        style={{
          ["--sk-gap-y-base" as any]: "0px",
          ["--sk-gap-y-md" as any]: "0px",
          ["--sk-gap-y-lg" as any]: "0px",
        }}
        innerClassName="[--sk-pad-y-base:12px] [--sk-pad-y-md:16px] !pt-8 !pb-3 md:!pt-12 md:!pb-4"
      >
        <div className="grid w-full gap-4 md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)] lg:items-center lg:gap-10">
          <div className="flex min-w-0 flex-col order-2 gap-4 md:gap-6 lg:order-none">
            <HeroHeadline
              headline={headline}
              spacing={spacing.md}
              multiplier={1.15}
            />
            <HeroSubhead
              subhead={subhead}
              spacing={spacing.lg}
              className="text-lg sm:text-xl md:text-xl lg:text-2xl"
            />
            <div className="flex flex-col gap-4 md:gap-5">
              <HeroCTAs
                cta1={cta1}
                cta2={cta2}
                ctaOrder={microVariations.ctaOrder}
                Button={Button}
                siteData={siteData}
                equalWidthOnMobile
                buttonClassName={HERO_V0_CTA_BUTTON_CLASS}
              />

              {(siteData.trustItems || []).length > 0 ? (
                <div className="grid grid-cols-1 gap-3 pt-1 text-sm md:grid-cols-2 md:gap-5 md:text-base">
                  {(siteData.trustItems || []).map(
                    (item: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 font-[family-name:var(--font-family)] text-[var(--text)]"
                      >
                        <CheckCircle2 className="h-5 w-5 text-[var(--accent)]" />
                        <span>{item}</span>
                      </div>
                    )
                  )}
                </div>
              ) : null}
            </div>
          </div>

          {/* Image RIGHT - on mobile appears first (order-1) */}
          <div className="order-1 min-w-0 lg:order-none">
            <HeroImage
              src={heroImageSrc}
              alt={headline}
              aspectRatio="none"
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="h-[min(220px,30svh)] md:h-[min(320px,42svh)] lg:h-[min(440px,58svh)] shadow-2xl rounded-lg border-2 border-[var(--accent)]"
            />
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}