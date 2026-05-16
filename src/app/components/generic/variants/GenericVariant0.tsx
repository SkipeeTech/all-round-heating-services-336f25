/**
 * VARIANT 0: Hero-style with Background Image (Variant 1 from sections_variants)
 * Full-width section with background image overlay, centered content
 */

import React from "react";
import type { GenericVariantProps } from "../types";
import { SectionContainer } from "../../layouts/SectionContainer";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";

export function GenericVariant0({ section, anchorId, onCtaClick, onFallbackCtaClick }: GenericVariantProps) {
  const ctaLinkTrim = (section.ctaLink || "").trim();
  const useHashFallback =
    ctaLinkTrim.startsWith("#") && typeof onFallbackCtaClick === "function";

  return (
    <section
      id={anchorId}
      className="relative mt-8 min-h-[70svh] w-full overflow-hidden md:mt-0 md:h-[65svh] md:min-h-0 lg:h-[70svh]"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={section.backgroundImageUrl}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[var(--bg)]/50" />
      </div>

      <SectionContainer
        siteData={{}}
        paddingClass="flex min-h-[70svh] w-full flex-col items-center justify-center py-12 md:h-[65svh] md:min-h-0 md:py-0 lg:h-[70svh]"
      >
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-5 text-center md:max-w-4xl md:gap-5">
          <h2 className={SECTION_MAIN_TITLE_CLASS}>
            {section.title}
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg lg:text-2xl">
            {section.description}
          </p>
          {section.ctaType && typeof onCtaClick === "function" ? (
            <button
              type="button"
              onClick={() => onCtaClick(section)}
              className="inline-block cursor-pointer rounded-md border-0 bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
            >
              {section.ctaText}
            </button>
          ) : useHashFallback ? (
            <button
              type="button"
              onClick={() => onFallbackCtaClick?.(section)}
              className="inline-block cursor-pointer rounded-md border-0 bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
            >
              {section.ctaText}
            </button>
          ) : (
            <a
              href={section.ctaLink || "#"}
              className="inline-block rounded-md bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
            >
              {section.ctaText}
            </a>
          )}
        </div>
      </SectionContainer>
    </section>
  );
}
