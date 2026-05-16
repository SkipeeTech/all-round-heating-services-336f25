/**
 * VARIANT 2: FULL-HEIGHT LEFT PANEL HERO
 *
 * Design spec requirements:
 * - Background image fills the entire hero section
 * - Content box: positioned left, small gap from all edges, stretches FULL HEIGHT of hero (top to bottom with small gaps)
 * - Box width: ~40-45% of hero width, leaving a large visible gap on the right
 * - Text layout inside box: 3-line stack — small label → big heading → small subhead (justify-between top)
 * - CTAs: 2 buttons, full-width inside box, stacked
 * - Trust/stat items: 3 stat boxes at bottom (avg response / jobs this month / customer rating)
 *   each with big number + small label beneath, ideally 2 inputs but 1 per box if needed
 * - Nav: logo left, nav links centered-right
 * - Box has small gap from the left/top/bottom edge of hero
 */

import React, { useLayoutEffect, useState } from "react";
import { useHeroData } from "../hooks/useHeroData";
import { HeroVariant2PanelBody } from "../components/HeroVariant2PanelBody";
import {
  FIXED_HEADER_HEIGHT_VAR,
  getSiteHeaderElement,
} from "../../layouts/FixedHeaderSpacer";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { trustItemsToStatRows } from "../utils/parse-trust-stat-items";
import type { HeroVariantProps } from "../types";

function parseLengthCssVarToPx(raw: string): number {
  const v = raw.trim();
  if (!v) return 0;
  if (v.endsWith("px")) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? Math.ceil(n) : 0;
  }
  if (v.endsWith("rem")) {
    const n = parseFloat(v);
    if (!Number.isFinite(n)) return 0;
    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const base = Number.isFinite(rootPx) ? rootPx : 16;
    return Math.ceil(n * base);
  }
  return 0;
}

const MAX_HEADER_ATTACH_FRAMES = 12;
const BOX_GAP = 12; // px — small gap between box and hero edges (all sides)

export function HeroVariant2({ siteData, Button }: HeroVariantProps) {
  const {
    headline,
    subhead,
    cta1,
    cta2,
    heroImageSrc,
    spacing,
    microVariations,
  } = useHeroData(siteData);

  const [headerOffsetPx, setHeaderOffsetPx] = useState(100);
  const [navSpacerPx, setNavSpacerPx] = useState(0);

  useLayoutEffect(() => {
    let ro: ResizeObserver | null = null;
    let rafId = 0;
    let frame = 0;
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const headerEl = getSiteHeaderElement();
      if (!(headerEl instanceof HTMLElement)) return;
      const measured = Math.ceil(headerEl.getBoundingClientRect().height);
      if (measured > 0) setHeaderOffsetPx(measured);
      const spacerRaw = getComputedStyle(document.documentElement).getPropertyValue(
        FIXED_HEADER_HEIGHT_VAR,
      );
      setNavSpacerPx(parseLengthCssVarToPx(spacerRaw));
    };

    const attach = (headerEl: HTMLElement) => {
      measure();
      ro = new ResizeObserver(measure);
      ro.observe(headerEl);
      window.addEventListener("resize", measure);
    };

    const tryAttach = () => {
      if (cancelled) return;
      const headerEl = getSiteHeaderElement();
      if (headerEl instanceof HTMLElement) {
        if (!cancelled) attach(headerEl);
        return;
      }
      frame += 1;
      if (frame < MAX_HEADER_ATTACH_FRAMES && !cancelled) {
        rafId = requestAnimationFrame(tryAttach);
      }
    };

    tryAttach();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, []);

  const heroSectionTokens = siteData.sectionTokens?.hero || {};

  /**
   * Hero min-height:
   * - When nav spacer is applied externally: 100svh minus the spacer height
   * - Fallback: 100vh minus measured header height
   */
  const heroMinHeight =
    navSpacerPx > 0
      ? `calc(100svh - ${navSpacerPx}px)`
      : `calc(100vh - ${headerOffsetPx}px)`;

  const heroStyleVars: React.CSSProperties = {
    "--bg": heroSectionTokens.backgroundColor || undefined,
    "--text": heroSectionTokens.textColor || undefined,
    "--font-family": heroSectionTokens.fontFamily || undefined,
    "--font-weight": heroSectionTokens.fontWeight
      ? String(heroSectionTokens.fontWeight)
      : undefined,
    "--accent": heroSectionTokens.primaryColor || undefined,
    "--accent2": heroSectionTokens.secondaryColor || undefined,
    "--hero-min-height": heroMinHeight,
    "--box-gap": `${BOX_GAP}px`,
  } as React.CSSProperties;

  const statItems = trustItemsToStatRows(siteData.trustItems, 3);

  const eyebrow: string =
    siteData.eyebrow ||
    heroSectionTokens.eyebrow ||
    "";

  const panelCommonProps = {
    eyebrow,
    headline,
    subhead,
    cta1,
    cta2,
    ctaOrder: microVariations.ctaOrder,
    Button,
    siteData,
    spacing,
    statItems,
  };

  return (
    <section
      id="hero"
      className="relative isolate z-0 w-full overflow-hidden !mt-0 !mb-0 !pt-0 !pb-0"
      style={heroStyleVars}
    >
      {/* ── Background image — always absolute, covers full section ─────── */}
      {/*
        On mobile the section height = content height, so the image fills whatever
        height the in-flow box produces.  On desktop the section is min 100vh and the
        image fills that.
      */}
      <div className="absolute inset-0 z-0">
        <div className="relative h-full w-full" style={{ minHeight: "inherit" }}>
          <ResponsiveCmsImage
            src={heroImageSrc}
            alt=""
            className="h-full w-full object-cover object-center"
            sizes="100vw"
            disableFadeIn
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-black/30" aria-hidden />
        </div>
      </div>

      {/* Mobile (<md): in-flow so content can grow; desktop block is display:none */}
      <div
        className="relative z-10 flex flex-col md:hidden"
        style={{
          minHeight: `calc(100svh - ${navSpacerPx > 0 ? navSpacerPx : headerOffsetPx}px)`,
        }}
      >
        <HeroVariant2PanelBody layout="mobile" {...panelCommonProps} />
      </div>

      {/* Desktop (md+): min-height shell + absolutely positioned left panel */}
      <div
        className="hidden md:block"
        style={{
          minHeight: `var(--hero-min-height, calc(100svh - ${navSpacerPx || headerOffsetPx}px))`,
        }}
      >
        <div
          className="absolute z-10 flex"
          style={{
            top: "var(--box-gap)",
            bottom: "var(--box-gap)",
            left: "var(--box-gap)",
            width: "clamp(300px, 44%, 520px)",
          }}
        >
          <HeroVariant2PanelBody layout="desktop" {...panelCommonProps} />
        </div>
      </div>
    </section>
  );
}
