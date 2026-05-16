/**
 * VARIANT 1: Split Layout (Variant 2 from sections_variants)
 * White background, 2-column grid with image left, content right
 */

import React from "react";
import type { GenericVariantProps } from "../types";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";

export function GenericVariant1({ section, anchorId, onCtaClick, onFallbackCtaClick }: GenericVariantProps) {
  const ctaLinkTrim = (section.ctaLink || "").trim();
  const useHashFallback =
    ctaLinkTrim.startsWith("#") && typeof onFallbackCtaClick === "function";

  return (
    <section
      id={anchorId}
      className="w-full py-8 md:py-10 mb-24 md:mb-32 lg:mb-40"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div
        className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}
      >
        <div className="grid items-center gap-8 md:gap-10 lg:grid-cols-2">
          <div className="order-1">
            <div className="aspect-[4/3] overflow-hidden rounded-none border-2 border-[var(--accent)] shadow-xl">
              <img
                src={section.backgroundImageUrl}
                alt=""
                className="block h-full w-full min-w-0 object-cover object-center"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
          <div className="order-2">
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-6`}>
              {section.title}
            </h2>
            <p className="text-lg text-[var(--text)] mb-8 leading-relaxed opacity-90">
              {section.description}
            </p>
            {section.ctaType && typeof onCtaClick === "function" ? (
              <button
                type="button"
                onClick={() => onCtaClick(section)}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4 border-0"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </button>
            ) : useHashFallback ? (
              <button
                type="button"
                onClick={() => onFallbackCtaClick?.(section)}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4 border-0"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </button>
            ) : (
              <a
                href={section.ctaLink || "#"}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
