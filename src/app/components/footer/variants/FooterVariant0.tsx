/**
 * Footer Variant 0: Traditional (Variant 1 from sections-vars)
 * Dark background, logo/social left, nav columns right
 */

import React from "react";
import { useFooterData } from "../hooks/useFooterData";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionLayoutTokens } from "../../layouts/getSectionLayoutTokens";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { FooterTrustBadges } from "../components/FooterTrustBadges";
import { FooterCTA } from "../components/FooterCTA";
import { NavLink } from "../../nav/NavLink";
import { buildFooterNavColumns, hasAnySocialLink } from "../utils/footer-utils";
import { FooterSocial } from "../components/FooterSocial";

const footerColumnLinkClass =
  "text-sm text-[var(--text)] opacity-80 no-underline transition-colors hover:opacity-100";

export function FooterVariant0({ siteData }: { siteData: any }) {
  const data = useFooterData(siteData);
  const pageMode = data.pageMode || "single";
  const styleVars = getSectionStyleVars(siteData.sectionTokens?.footer);
  const footerLayoutTokens = getSectionLayoutTokens("footer", siteData);

  const navColumns = buildFooterNavColumns(data.footerLinks);

  const footerCta = data.footerCta;
  const showFooterCtaBar =
    !!footerCta &&
    Boolean(
      footerCta.type ||
      (footerCta.target && String(footerCta.target).trim()) ||
      (data.footerCtaHeadline ?? footerCta.headline ?? "").trim() ||
      (data.footerCtaSubtext ?? footerCta.subtext ?? "").trim() ||
      (footerCta.label || data.ctaText || "").trim(),
    );

  return (
    <footer className="w-full overflow-hidden bg-[var(--bg)] text-[var(--text)]" style={{ ...styleVars, background: "var(--bg)" }}>
      <div className="h-0.5 w-full bg-[var(--accent)]" aria-hidden />
      <SectionContainer
        siteData={siteData}
        marginBottom={false}
        paddingClass="py-8 md:py-10"
        layout={footerLayoutTokens}
      >
        {footerCta && showFooterCtaBar && (
          <div className="mb-8">
            <FooterCTA
              headline={data.footerCtaHeadline ?? footerCta.headline ?? "Get in touch"}
              subtext={data.footerCtaSubtext ?? footerCta.subtext ?? ""}
              ctaText={footerCta.label || data.ctaText || "Get Quote"}
              cta={footerCta}
              siteData={siteData}
            />
          </div>
        )}
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr]">
          <div className="lg:col-span-2">
            <div className="font-[family-name:var(--font-family)] text-xl font-bold text-[var(--text)] mb-4 text-center md:text-left">
              {data.businessName}
            </div>
            {hasAnySocialLink(data.socialLinks) ? (
              <div className="flex justify-center md:justify-start">
                <FooterSocial
                  socialLinks={data.socialLinks}
                  typography={data.typography}
                  spacing={data.spacing}
                />
              </div>
            ) : null}
          </div>

          {navColumns.map((column, index) => (
            <div key={index}>
              <h3 className="mb-4 font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)] text-center md:text-left">
                {column.title}
              </h3>
              <ul className="flex list-none flex-col gap-2 p-0 m-0 items-center md:items-start">
                {column.links.map((link: { label: string; href?: string }, linkIndex: number) => (
                  <li key={linkIndex}>
                    {link.href?.startsWith("#") && pageMode === "single" ? (
                      <NavLink
                        to={link.href.slice(1)}
                        pageMode="single"
                        className={footerColumnLinkClass}
                      >
                        {link.label}
                      </NavLink>
                    ) : (
                      <a href={link.href || "#"} className={footerColumnLinkClass}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {data.trustItems.length > 0 && (
          <div className="border-t border-[var(--stroke)] py-6">
            <FooterTrustBadges
              trustItems={data.trustItems}
              iconNames={{ trust: data.iconNames.trust }}
              typography={data.typography}
              spacing={data.spacing}
              variant="horizontal"
            />
          </div>
        )}
        <div className="border-t border-[var(--stroke)] pt-6 text-center md:pt-8 md:text-left">
          <p className="text-sm text-[var(--text)] opacity-80 text-center md:text-left">
            {data.copyrightText ||
              `© ${new Date().getFullYear()} ${data.businessName}. All rights reserved.`}
          </p>
        </div>
      </SectionContainer>
    </footer>
  );
}
