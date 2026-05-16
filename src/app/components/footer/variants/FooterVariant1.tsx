/**
 * Footer Variant 1: Compact (Variant 2 from sections-vars)
 * Accent top bar, brand/social row, accent hairline dividers, nav grid
 */

import React from "react";
import { useFooterData } from "../hooks/useFooterData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { FooterTrustBadges } from "../components/FooterTrustBadges";
import { NavLink } from "../../nav/NavLink";
import { buildFooterNavColumns, hasAnySocialLink } from "../utils/footer-utils";
import { FooterSocial } from "../components/FooterSocial";

function FooterVariant1AccentRule() {
  return (
    <div
      className="h-px w-full shrink-0"
      style={{
        backgroundColor: "color-mix(in srgb, var(--accent) 30%, transparent)",
      }}
      aria-hidden
    />
  );
}

const footerV1ColumnLinkClass =
  "block w-full text-center text-sm text-[var(--text)] opacity-85 no-underline transition-colors hover:text-[var(--accent)] hover:opacity-100";

/** Equal-width columns that respond to how many link groups exist (1–5). */
function footerV1NavGridClass(columnCount: number): string {
  if (columnCount <= 1) return "grid-cols-1";
  if (columnCount === 2) return "grid-cols-1 sm:grid-cols-2";
  if (columnCount === 3) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  if (columnCount === 4) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
  return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5";
}

export function FooterVariant1({ siteData }: { siteData: any }) {
  const data = useFooterData(siteData);
  const pageMode = data.pageMode || "single";
  const styleVars = getSectionStyleVars(siteData.sectionTokens?.footer);

  const navColumns = buildFooterNavColumns(data.footerLinks);

  const sectionGap = "flex flex-col gap-8 md:gap-10";

  return (
    <footer
      className="w-full overflow-hidden bg-[var(--bg)] text-[var(--text)]"
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className="h-0.5 w-full bg-[var(--accent)]" aria-hidden />

      <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X} py-8 md:py-10`}>
        <div className={sectionGap}>
          {/* Brand */}
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="font-[family-name:var(--font-family)] text-2xl font-bold tracking-tight text-[var(--text)] text-center sm:text-left">
              {data.businessName}
            </div>
            {hasAnySocialLink(data.socialLinks) ? (
              <div className="flex shrink-0 justify-center sm:justify-end">
                <FooterSocial
                  socialLinks={data.socialLinks}
                  typography={data.typography}
                  spacing={data.spacing}
                />
              </div>
            ) : null}
          </div>

          <FooterVariant1AccentRule />

          {/* Link columns */}
          {navColumns.length > 0 && (
            <div
              className={`grid w-full gap-x-8 gap-y-8 sm:gap-x-10 lg:gap-x-10 xl:gap-x-14 ${footerV1NavGridClass(navColumns.length)}`}
            >
              {navColumns.map((column, index) => (
                <div key={index} className="flex min-w-0 flex-col items-center text-center">
                  <h3 className="mb-3 w-full max-w-full font-[family-name:var(--font-family)] text-base font-semibold leading-snug text-[var(--text)] underline decoration-2 decoration-[var(--accent)] underline-offset-[6px]">
                    {column.title}
                  </h3>
                  <ul className="m-0 flex w-full list-none flex-col items-center gap-1.5 p-0">
                    {column.links.map((link: { label: string; href?: string }, linkIndex: number) => (
                      <li key={linkIndex} className="w-full">
                        {link.href?.startsWith("#") && pageMode === "single" ? (
                          <NavLink
                            to={link.href.slice(1)}
                            pageMode="single"
                            className={footerV1ColumnLinkClass}
                          >
                            {link.label}
                          </NavLink>
                        ) : (
                          <a href={link.href || "#"} className={footerV1ColumnLinkClass}>
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {data.trustItems.length > 0 && (
            <>
              <FooterVariant1AccentRule />
              <div className="py-1">
                <FooterTrustBadges
                  trustItems={data.trustItems}
                  iconNames={{ trust: data.iconNames.trust }}
                  typography={data.typography}
                  spacing={data.spacing}
                  variant="horizontal"
                />
              </div>
            </>
          )}

          <FooterVariant1AccentRule />

          <div className="text-center">
            <p className="text-sm text-[var(--text)] opacity-75">
              {data.copyrightText ||
                `© ${new Date().getFullYear()} ${data.businessName}. All rights reserved.`}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
