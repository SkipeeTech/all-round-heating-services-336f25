/**
 * VARIANT 0: Image Left, Content Right (Variant 1 from sections-vars)
 * Image left, content right (50/50), stats in 3-column grid.
 * Section is full width (PAGE has no horizontal padding); content uses CONTENT_PADDING_X.
 */

import React from "react";
import { useAboutData } from "../hooks/useAboutData";
import { useAboutSectionCtaClick } from "../hooks/useAboutSectionCtaClick";
import { AboutImage } from "../components/AboutImage";
import { AboutSectionInlineCta } from "../components/AboutSectionInlineCta";
import { getAboutImageUrl } from "../utils/about-utils";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionLayoutTokens } from "../../layouts/getSectionLayoutTokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { AboutVariantProps } from "../types";

export function AboutVariant0({ siteData, isFirstContentSection }: AboutVariantProps) {
  const {
    aboutSectionTitle,
    aboutSectionDescription,
    aboutSectionCtaText,
    showAboutSectionCta,
    aboutStats,
  } = useAboutData(siteData);
  const { handleCtaClick } = useAboutSectionCtaClick(siteData);

  const imageUrl = getAboutImageUrl(siteData.aboutImageUrl);

  const stats = aboutStats.length > 0 ? aboutStats : [
    { value: "10+", label: "Years" },
    { value: "500+", label: "Projects" },
    { value: "50+", label: "Clients" },
  ];

  // Section-level design tokens for ABOUT
  const aboutSectionTokens = siteData.sectionTokens?.about || {};
  const aboutStyleVars: React.CSSProperties = {
    "--bg": aboutSectionTokens.backgroundColor || undefined,
    "--text": aboutSectionTokens.textColor || undefined,
    "--font-family": aboutSectionTokens.fontFamily || undefined,
    "--font-weight": aboutSectionTokens.fontWeight
      ? String(aboutSectionTokens.fontWeight)
      : undefined,
    "--accent": aboutSectionTokens.primaryColor || undefined,
    "--accent2": aboutSectionTokens.secondaryColor || undefined,
  } as React.CSSProperties;

  const aboutLayoutTokens = getSectionLayoutTokens("about", siteData);

  if (!aboutLayoutTokens) {
    return (
      <section
        id="about"
        className={`w-full mb-12 md:mb-16 ${isFirstContentSection ? "pt-12 md:pt-16 pb-8 md:pb-10" : "py-8 md:py-10"}`}
        style={{
          ...aboutStyleVars,
          background: "var(--bg)",
        }}
      >
        <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}>
          <div className="grid items-start gap-10 md:gap-12 lg:grid-cols-2">
            <div className="mx-auto w-full max-w-[420px] border-t-4 border-l-4 border-[var(--accent)] lg:max-w-[420px] xl:max-w-[430px]">
              <AboutImage
                src={imageUrl}
                alt="About"
                className="w-full aspect-[3/4] rounded-none shadow-xl object-cover"
              />
            </div>

            <div className="flex flex-col gap-6 md:gap-8">
              <div>
                <h2 className={SECTION_MAIN_TITLE_CLASS}>
                  {aboutSectionTitle || "About Us"}
                </h2>
                <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed mb-4">
                  {aboutSectionDescription ||
                    "We're a passionate team dedicated to creating innovative solutions that transform businesses and empower people."}
                </p>
                <AboutSectionInlineCta
                  show={showAboutSectionCta}
                  label={aboutSectionCtaText ?? ""}
                  onClick={handleCtaClick}
                />
              </div>

              <div className="pt-6">
                {/* Values row */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 items-stretch mb-1">
                  {stats.slice(0, 3).map((stat, index) => (
                    <div key={index} className="flex flex-col justify-start items-center gap-1.5">
                      {stat.icon && String(stat.icon).trim() && (
                        <img src={stat.icon} alt={stat.label || ""} className="h-6 w-6 shrink-0 object-contain sm:h-7 sm:w-7 md:h-8 md:w-8" loading="eager" decoding="async" />
                      )}
                      <div className="font-[family-name:var(--font-family)] text-[clamp(1.25rem,5vw,1.9rem)] md:text-3xl font-bold text-[var(--accent)] leading-none">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>
                {/* Labels row */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                  {stats.slice(0, 3).map((stat, index) => (
                    <div key={index} className="font-[family-name:var(--font-family)] text-[clamp(0.86rem,2.9vw,1rem)] text-[var(--text)] opacity-90 leading-snug text-center">
                      {stat.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <SectionContainer
      siteData={siteData}
      id="about"
      maxWidth="1280px"
      background="var(--bg)"
      style={aboutStyleVars}
      layout={aboutLayoutTokens}
    >
      <div className="grid items-start gap-10 md:gap-12 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-[420px] border-t-4 border-l-4 border-[var(--accent)] lg:max-w-[420px] xl:max-w-[430px]">
          <AboutImage
            src={imageUrl}
            alt="About"
            className="w-full aspect-[3/4] rounded-none shadow-xl object-cover"
          />
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          <div>
            <h2 className={SECTION_MAIN_TITLE_CLASS}>
              {aboutSectionTitle || "About Us"}
            </h2>
            <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed mb-4">
              {aboutSectionDescription ||
                "We're a passionate team dedicated to creating innovative solutions that transform businesses and empower people."}
            </p>
            <AboutSectionInlineCta
              show={showAboutSectionCta}
              label={aboutSectionCtaText ?? ""}
              onClick={handleCtaClick}
            />
          </div>

          <div className="pt-6">
            {/* Values row */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 items-stretch mb-1">
              {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className="flex flex-col justify-start items-center gap-1.5">
                  {stat.icon && String(stat.icon).trim() && (
                    <img src={stat.icon} alt={stat.label || ""} className="h-6 w-6 shrink-0 object-contain sm:h-7 sm:w-7 md:h-8 md:w-8" loading="eager" decoding="async" />
                  )}
                  <div className="font-[family-name:var(--font-family)] text-[clamp(1.25rem,5vw,1.9rem)] md:text-3xl font-bold text-[var(--accent)] leading-none">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
            {/* Labels row */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className="font-[family-name:var(--font-family)] text-[clamp(0.86rem,2.9vw,1rem)] text-[var(--text)] opacity-90 leading-snug text-center">
                  {stat.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
