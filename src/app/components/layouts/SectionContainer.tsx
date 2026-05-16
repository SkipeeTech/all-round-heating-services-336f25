import React from "react";
import { cn } from "../ui/utils";
import { CONTENT_PADDING_X } from "./constants";
import type { SectionLayoutTokens } from "./getSectionLayoutTokens";

type SectionDensity = "compact" | "default" | "spacious";

interface SectionContainerProps {
  siteData: any;
  children: React.ReactNode;
  id?: string;
  className?: string;
  /**
   * Optional maxWidth override; use Tailwind class e.g. max-w-7xl
   */
  maxWidth?: string;
  /**
   * Optional background for the full-width section area (Tailwind class e.g. bg-slate-50)
   */
  background?: string;
  /**
   * Optional style (e.g. section token CSS vars) merged onto the section element.
   */
  style?: React.CSSProperties;
  /**
   * Controls vertical rhythm for the section.
   */
  density?: SectionDensity;
  /**
   * When true (default), adds mb-24 md:mb-32 lg:mb-40. Set false for footer.
   * Pass a Tailwind class string (e.g. "mb-12 md:mb-16") to override.
   */
  marginBottom?: boolean | string;
  /**
   * Optional padding override for inner content (e.g. "pt-6 md:pt-8 pb-12 md:pb-16").
   * Overrides density when provided.
   */
  paddingClass?: string;
  /**
   * Optional override for horizontal content padding (replaces CONTENT_PADDING_X when provided).
   * Use for full-bleed or custom mobile padding (e.g. "px-4 md:px-8 lg:px-40").
   */
  contentPaddingClass?: string;

  /**
   * When provided, overrides density + paddingClass + contentPaddingClass with numeric
   * CMS-driven spacing tokens (desktop px values) translated into responsive CSS.
   */
  layout?: SectionLayoutTokens | null;
  /** Merged onto the inner content wrapper (e.g. `max-md:!pb-4` to trim token padding on mobile). */
  innerClassName?: string;
}

export function SectionContainer({
  siteData: _siteData,
  children,
  id,
  className,
  maxWidth,
  background = "transparent",
  style,
  density = "default",
  marginBottom = true,
  paddingClass,
  contentPaddingClass,
  layout,
  innerClassName,
}: SectionContainerProps) {
  const densityClasses: Record<SectionDensity, string> = {
    compact: "py-8 md:py-10",
    default: "py-12 md:py-16",
    spacious: "py-16 md:py-20",
  };

  const widthClasses = maxWidth
    ? maxWidth.includes("px") || maxWidth.includes("rem")
      ? `max-w-[${maxWidth}]`
      : maxWidth
    : "max-w-6xl";

  const isCssValue = background && background !== "transparent" && (background.startsWith("var(") || background.startsWith("#") || background.startsWith("rgb"));
  const sectionStyle = isCssValue ? { background } : undefined;
  const sectionClassName = isCssValue ? "w-full" : `w-full ${background === "transparent" ? "" : background}`;

  const useLayoutTokens = !!layout;

  const tokenPadYDesktop = layout?.sectionPaddingYDesktopPx ?? 0;
  const tokenGapYDesktop = layout?.sectionGapYDesktopPx ?? 0;
  const tokenContainerXDesktop = layout?.containerPaddingXDesktopPx ?? 0;

  const padYBase = Math.round(tokenPadYDesktop * 0.75); // 64 -> 48 (py-12)
  const padYMd = Math.round(tokenPadYDesktop * 1); // 64 -> 64 (md:py-16)

  const gapYBase = Math.round(tokenGapYDesktop * 0.6); // 160 -> 96 (mb-24)
  const gapYMd = Math.round(tokenGapYDesktop * 0.8); // 160 -> 128 (md:mb-32)
  const gapYLg = Math.round(tokenGapYDesktop * 1); // 160 -> 160 (lg:mb-40)

  const containerXBase = Math.round(tokenContainerXDesktop * 0.2); // 160 -> 32 (px-8)
  const containerXSm = Math.round(tokenContainerXDesktop * 0.3); // 160 -> 48 (sm:px-12)
  const containerXMd = Math.round(tokenContainerXDesktop * 0.5); // 160 -> 80 (md:px-20)
  const containerXLg = Math.round(tokenContainerXDesktop * 1); // 160 -> 160 (lg:px-40)

  const tokenGapYBase = marginBottom === false ? 0 : gapYBase;
  const tokenGapYMd = marginBottom === false ? 0 : gapYMd;
  const tokenGapYLg = marginBottom === false ? 0 : gapYLg;

  const marginClass = !useLayoutTokens
    ? marginBottom === false
      ? ""
      : typeof marginBottom === "string"
        ? marginBottom
        : "mb-24 md:mb-32 lg:mb-40"
    : typeof marginBottom === "string"
      ? marginBottom
      : "";

  const tokenOuterVars =
    useLayoutTokens && typeof marginBottom !== "string"
      ? ({
          ["--sk-gap-y-base" as any]: `${tokenGapYBase}px`,
          ["--sk-gap-y-md" as any]: `${tokenGapYMd}px`,
          ["--sk-gap-y-lg" as any]: `${tokenGapYLg}px`,
        } as React.CSSProperties)
      : undefined;

  const tokenInnerVars = useLayoutTokens
    ? ({
        ["--sk-pad-y-base" as any]: `${padYBase}px`,
        ["--sk-pad-y-md" as any]: `${padYMd}px`,
        ["--sk-container-x-base" as any]: `${containerXBase}px`,
        ["--sk-container-x-sm" as any]: `${containerXSm}px`,
        ["--sk-container-x-md" as any]: `${containerXMd}px`,
        ["--sk-container-x-lg" as any]: `${containerXLg}px`,
      } as React.CSSProperties)
    : undefined;

  return (
    <>
      <section
        id={id}
        className={`${sectionClassName} ${marginClass} ${className ?? ""}`.trim()}
        style={{ ...style, ...sectionStyle, ...tokenOuterVars }}
        data-skipee-section-outer={useLayoutTokens && typeof marginBottom !== "string" ? "true" : undefined}
      >
        <div
          className={cn(
            "mx-auto w-full lg:max-w-none",
            widthClasses,
            useLayoutTokens ? undefined : contentPaddingClass ?? CONTENT_PADDING_X,
            useLayoutTokens ? undefined : paddingClass ?? densityClasses[density],
            innerClassName,
          )}
          style={tokenInnerVars}
          data-skipee-section-inner={useLayoutTokens ? "true" : undefined}
        >
          {children}
        </div>
      </section>

      {useLayoutTokens ? (
        <style>{`
          [data-skipee-section-outer="true"] {
            margin-bottom: var(--sk-gap-y-base);
          }
          @media (min-width: 768px) {
            [data-skipee-section-outer="true"] {
              margin-bottom: var(--sk-gap-y-md);
            }
          }
          @media (min-width: 1024px) {
            [data-skipee-section-outer="true"] {
              margin-bottom: var(--sk-gap-y-lg);
            }
          }

          [data-skipee-section-inner="true"] {
            padding-top: var(--sk-pad-y-base);
            padding-bottom: var(--sk-pad-y-base);
            padding-left: var(--sk-container-x-base);
            padding-right: var(--sk-container-x-base);
          }
          @media (min-width: 640px) {
            [data-skipee-section-inner="true"] {
              padding-left: var(--sk-container-x-sm);
              padding-right: var(--sk-container-x-sm);
            }
          }
          @media (min-width: 768px) {
            [data-skipee-section-inner="true"] {
              padding-top: var(--sk-pad-y-md);
              padding-bottom: var(--sk-pad-y-md);
              padding-left: var(--sk-container-x-md);
              padding-right: var(--sk-container-x-md);
            }
          }
          @media (min-width: 1024px) {
            [data-skipee-section-inner="true"] {
              padding-left: var(--sk-container-x-lg);
              padding-right: var(--sk-container-x-lg);
            }
          }
        `}</style>
      ) : null}
    </>
  );
}

