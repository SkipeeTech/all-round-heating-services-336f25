/**
 * Accreditations section - single variant: logos with optional marquee animation
 */

import React from "react";
import { useAccreditationsData } from "../hooks/useAccreditationsData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { AccreditationsVariantProps } from "../types";

// Infinite marquee: N identical copies; translate by -100/N% so we move exactly one copy
// width per cycle. Using 8 copies keeps the track long enough that the viewport never
// shows empty space (track width >= 2× viewport in practice).
const MARQUEE_COPIES = 2;
const MARQUEE_TRANSLATE_PCT = -100 / MARQUEE_COPIES;

const marqueeKeyframes = `
@keyframes accreditations-marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(${MARQUEE_TRANSLATE_PCT}%); }
}
.animate-accreditations-marquee {
  animation: accreditations-marquee 30s linear infinite;
}
`;

function LogoItem({
  item,
}: {
  item: { logoUrl: string; name?: string; link?: string };
}) {
  const content = (
    <div className="flex min-w-[180px] max-w-[260px] shrink-0 flex-col items-center justify-center p-4">
      <img
        src={item.logoUrl}
        alt={item.name || "Accreditation"}
        className="h-20 w-auto max-w-full object-contain opacity-85 md:h-24"
        loading="eager"
        decoding="async"
      />
      {item.name && (
        <span className="mt-1 text-center font-[family-name:var(--font-family)] text-xs text-[var(--text)] opacity-80">
          {item.name}
        </span>
      )}
    </div>
  );

  if (typeof item.link === "string" && item.link.trim() !== "") {
    return (
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="no-underline text-inherit"
      >
        {content}
      </a>
    );
  }
  return content;
}

export function AccreditationsVariant0({ siteData }: AccreditationsVariantProps) {
  const {
    accreditations,
    accreditationsSectionTitle,
    accreditationsSectionSubtitle,
    accreditationsAnimationEnabled,
    accreditationsMarqueeDuration,
  } = useAccreditationsData(siteData);

  if (accreditations.length === 0) return null;

  if (
    typeof window !== "undefined" &&
    accreditationsAnimationEnabled &&
    process.env.NODE_ENV === "development"
  ) {
    console.log(
      "[AccreditationsVariant0] marquee animationDuration applied:",
      accreditationsMarqueeDuration
    );
  }

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.accreditations);

  return (
    <section
      id="accreditations"
      className={`w-full bg-[var(--bg)] py-8 md:py-10 mb-12 md:mb-16 ${CONTENT_PADDING_X}`}
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <style>{marqueeKeyframes}</style>
      <div className="mx-auto w-full max-w-[1280px] lg:max-w-none">
        {(accreditationsSectionTitle || accreditationsSectionSubtitle) && (
          <div className="mx-auto mb-8 md:mb-10 max-w-3xl text-center">
            {accreditationsSectionSubtitle && (
              <p className="font-[family-name:var(--font-family)] text-sm uppercase tracking-wider text-[var(--text)] opacity-80 mb-2 leading-snug">
                {accreditationsSectionSubtitle}
              </p>
            )}
            {accreditationsSectionTitle && (
              <h2 className="font-[family-name:var(--font-family)] font-bold text-3xl md:text-4xl text-[var(--text)] tracking-tight leading-tight m-0">
                {accreditationsSectionTitle}
              </h2>
            )}
          </div>
        )}

        {accreditationsAnimationEnabled ? (
          <div className="w-full overflow-hidden" aria-hidden="true">
            <div
              className="flex w-max animate-accreditations-marquee"
              style={{ minWidth: "200vw", animationDuration: accreditationsMarqueeDuration }}
            >
              {Array.from({ length: MARQUEE_COPIES }, (_, i) => accreditations).flat().map((item, index) => (
                <LogoItem key={`${item.id ?? index}-${index}`} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {accreditations.map((item, index) => (
              <LogoItem key={item.id ?? index} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
