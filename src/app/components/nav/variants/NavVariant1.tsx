/**
 * VARIANT 1 — FIXED
 *
 * Fixes applied:
 *  1. Scroll glitch — the semi-transparent `color-mix(…)` background was causing a
 *     repaint flash because the browser had to re-composite the backdrop-blur layer on
 *     every scroll tick. Removed the transparent-bg trick; nav is always fully opaque
 *     (bg-[var(--bg)]). The height animation alone handles the scroll feel cleanly.
 *
 *  2. Mobile logo perfectly centred using absolute positioning + balanced spacers.
 *
 *  3. CTAs stacked vertically on desktop only.
 *
 *  4. Scroll white flash — flex + absolutely centred logo let the bar height change
 *     out of sync with the row for a frame. Replaced with the same 3-col grid as
 *     NavVariant2 (links | logo | actions) so layout matches VAR 0/2 stability.
 */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { useNavData } from "../hooks/useNavData";
import { NavLink } from "../NavLink";
import { getFullNavLinksFromSiteData } from "../utils/nav-utils";
import { ServicesDropdown } from "../ServicesDropdown";
import { NavLogo } from "../components/NavLogo";
import { NavDesktopActionsColumn } from "../components/NavDesktopActionsColumn";
import { ThemeToggle } from "../components/ThemeToggle";
import { useBookingData } from "../../booking/hooks/useBookingData";
import { handleCtaAction } from "../../../utils/cta-handler";
import type { NavVariantProps } from "../types";
import { useNavScrolled } from "../hooks/useNavScrolled";
import {
  NAV_ELEMENT_SCALE,
  NAV_LOGO_COMPACT_SCALE,
  NAV_LOGO_DIMS,
} from "../constants";

/** Same horizontal rhythm as NavVariant2 — grid + padding avoids flex/absolute reflow flashes on scroll. */
const NAV_V1_PADDING_X =
  "px-3 sm:px-4 md:px-5 lg:px-6 xl:px-10 2xl:px-14";

const NAV_V1_LINK_GAP =
  "gap-x-[calc(0.35rem*var(--nav-scale))] gap-y-2 sm:gap-x-[calc(0.4rem*var(--nav-scale))] md:gap-x-[calc(0.45rem*var(--nav-scale))] lg:gap-x-[calc(0.6rem*var(--nav-scale))] xl:gap-x-[calc(0.85rem*var(--nav-scale))]";

export function NavVariant1({ siteData, Button }: NavVariantProps) {
  const navData = useNavData(siteData);
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [transitionsReady, setTransitionsReady] = useState(false);

  const isScrolled = useNavScrolled();
  const navScale = isScrolled
    ? NAV_ELEMENT_SCALE * NAV_LOGO_COMPACT_SCALE
    : NAV_ELEMENT_SCALE;
  const navRuntimeScaledPx = (basePx: number) => Math.round(basePx * navScale);

  const navSectionTokens = siteData.sectionTokens?.nav || {};

  const navStyleVars: React.CSSProperties = {
    "--bg": navSectionTokens.backgroundColor || undefined,
    "--text": navSectionTokens.textColor || undefined,
    "--font-family": navSectionTokens.fontFamily || undefined,
    "--font-weight": navSectionTokens.fontWeight
      ? String(navSectionTokens.fontWeight)
      : undefined,
    "--accent": navSectionTokens.primaryColor || undefined,
    "--accent2": navSectionTokens.secondaryColor || undefined,
  } as React.CSSProperties;

  const handleCTAClick = () => {
    const cta = navData.navCta ?? { label: navData.cta1 };

    handleCtaAction({
      siteData,
      cta,
      navigate,
      isBookingEnabled: bookingData.isEnabled,
    });
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinks = getFullNavLinksFromSiteData(siteData);

  const hasNavLinks = navLinks.length > 0;

  const servicesDropdownConfig =
    siteData.servicesDropdown ||
    (siteData.footerLinks?.services && {
      label: "Services",
      useDropdown: true,
      items: siteData.footerLinks.services,
    });

  const showAsDropdown =
    servicesDropdownConfig &&
    servicesDropdownConfig.useDropdown !== false &&
    Array.isArray(servicesDropdownConfig.items) &&
    servicesDropdownConfig.items.length > 0;

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => document.body.classList.remove("overflow-hidden");
  }, [mobileMenuOpen]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setTransitionsReady(true), 350);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        closeMobileMenu();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen]);

  const linkClasses =
    "block min-w-0 max-w-[7.5rem] shrink truncate overflow-hidden text-ellipsis whitespace-nowrap " +
    "no-underline transition-colors [font-family:var(--font-family)] " +
    "text-[0.8125rem] sm:text-[0.875rem] md:text-[0.875rem]";
  const linkBase = "text-[var(--text)] opacity-90 hover:text-[var(--text)]";
  const linkActive = "underline underline-offset-4 decoration-[var(--accent)]";

  const logoImageWidth = navRuntimeScaledPx(220);
  const logoContainerHeight = navRuntimeScaledPx(60);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 w-full
        bg-[var(--bg)]
        border-b-2
        transition-[border-color] duration-300
        motion-reduce:transition-none
        ${
          isScrolled
            ? "border-[var(--accent)] shadow-md"
            : "border-[var(--accent)]/40 shadow-none"
        }
      `}
      style={{
        ...navStyleVars,
        ["--nav-scale" as string]: NAV_ELEMENT_SCALE,
        willChange: "border-color",
        transition: transitionsReady ? "border-color 300ms ease-out" : "none",
        paddingTop: isScrolled ? "0.15rem" : "1.25rem",
        paddingBottom: isScrolled ? "0.15rem" : "1.25rem",
      }}
    >
      <div
        className={[
          "grid w-full items-center gap-x-2 sm:gap-x-3",
          hasNavLinks
            ? "grid-cols-[auto_minmax(0,1fr)_auto]"
            : "grid-cols-[auto_minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_auto]",
          NAV_V1_PADDING_X,
          "py-[calc(0.5rem*var(--nav-scale))] md:py-[calc(0.75rem*var(--nav-scale))] lg:py-[calc(1rem*var(--nav-scale))]",
        ].join(" ")}
      >
        {/* Col 1: hamburger (mobile) + nav links (desktop) */}
        <div
          className={[
            "relative z-20 flex min-w-0 items-center justify-self-start",
            !hasNavLinks ? "md:hidden" : "",
          ].join(" ")}
        >
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="relative z-20 flex h-[calc(2.75rem*var(--nav-scale))] w-[calc(2.75rem*var(--nav-scale))] shrink-0 items-center justify-center rounded-md border-0 bg-transparent p-2 text-[var(--text)] opacity-90 transition-colors hover:bg-[var(--stroke)]/40 hover:text-[var(--text)] md:hidden"
          >
            {mobileMenuOpen ? (
              <X size={navRuntimeScaledPx(24)} strokeWidth={2} />
            ) : (
              <Menu size={navRuntimeScaledPx(24)} strokeWidth={2} />
            )}
          </button>

          {hasNavLinks ? (
            <nav
              className={`hidden min-w-0 flex-nowrap items-center justify-start [overflow:visible] md:flex ${NAV_V1_LINK_GAP}`}
              aria-label="Primary"
            >
              {navLinks.map((link) => {
                const isServicesLink =
                  servicesDropdownConfig &&
                  link.label === servicesDropdownConfig.label &&
                  showAsDropdown;

                if (isServicesLink) {
                  return (
                    <ServicesDropdown
                      key={link.to}
                      triggerLink={link}
                      items={servicesDropdownConfig.items}
                      pageMode={navData.pageMode}
                      align="left"
                      triggerClassName={`${linkClasses} ${linkBase} hover:underline hover:underline-offset-4 hover:decoration-[var(--accent)]`}
                      triggerActiveClassName={linkActive}
                    />
                  );
                }

                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    pageMode={navData.pageMode}
                    className={`${linkClasses} ${linkBase} hover:underline hover:underline-offset-4 hover:decoration-[var(--accent)]`}
                    activeClassName={linkActive}
                  >
                    {link.label}
                  </NavLink>
                );
              })}
            </nav>
          ) : null}
        </div>

        {/* Col 2: logo — grid cell (no absolute); stable height with VAR 0/2 */}
        <div
          className={[
            "flex min-w-0 justify-center px-1",
            !hasNavLinks ? "md:justify-start" : "",
          ].join(" ")}
        >
          <a
            href={navData.homePath}
            className="flex max-w-full min-w-0 shrink-0 items-center justify-center no-underline"
          >
            {navData.logoUrl ? (
              <NavLogo
                logoUrl={navData.logoUrl}
                businessName={navData.businessName}
                BadgeIcon={navData.iconNames.badge}
                {...NAV_LOGO_DIMS}
                containerHeight={logoContainerHeight}
                imageWidth={logoImageWidth}
                wrapperClassName={
                  transitionsReady ? "motion-reduce:transition-none" : ""
                }
                showBackground={false}
              />
            ) : (
              <span className="max-w-full truncate text-center font-bold text-[var(--text)] [font-family:var(--font-family)] text-[calc(1rem*var(--nav-scale))] sm:text-[calc(1.125rem*var(--nav-scale))] md:text-[calc(1.25rem*var(--nav-scale))] lg:text-[calc(1.5rem*var(--nav-scale))]">
                {navData.businessName}
              </span>
            )}
          </a>
        </div>

        {/* Col 3: desktop CTAs + mobile width balance (matches NavVariant2) */}
        <div className="relative z-20 flex min-w-0 shrink-0 flex-col items-end justify-center justify-self-end gap-0">
          <NavDesktopActionsColumn
            siteData={siteData}
            Button={Button}
            onCtaClick={handleCTAClick}
            ctaLabel={navData.cta1}
            phoneNumber={navData.phoneNumber}
            navScaledPx={navRuntimeScaledPx}
            ctaButtonClassName="!px-3 !py-2 !text-[12px] !leading-tight shadow-md md:!py-2.5 md:!text-[13px] w-full"
            phoneLinkClassName="flex items-center justify-center gap-1.5 px-2 py-1 font-[family-name:var(--font-family)] text-[calc(0.78rem*var(--nav-scale))] font-semibold leading-tight text-[var(--accent)] no-underline transition-opacity hover:opacity-75 md:px-2.5 md:py-1.5"
            ctaButtonStyle={{ marginRight: "-0.5rem" }}
          />
          <div
            className="w-[calc(2.75rem*var(--nav-scale))] shrink-0 md:hidden"
            aria-hidden
          />
        </div>
      </div>

      {/* Backdrop */}
      <div
        role="presentation"
        onClick={closeMobileMenu}
        className={`fixed inset-0 z-[9998] bg-black/50 transition-opacity duration-200 ease-out md:hidden ${
          mobileMenuOpen
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
      />

      {/* Mobile menu */}
      <div
        className={`fixed top-0 left-0 z-[9999] flex h-full w-[min(300px,88vw)] flex-col overflow-y-auto bg-[var(--bg)] shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--stroke)] px-[calc(1.25rem*var(--nav-scale))] py-[calc(1rem*var(--nav-scale))]">
          <span className="font-[family-name:var(--font-family)] text-[calc(0.875rem*var(--nav-scale))] font-semibold uppercase tracking-wider text-[var(--text)] opacity-70">
            Menu
          </span>

          <button
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="-mr-2 flex h-[calc(2.5rem*var(--nav-scale))] w-[calc(2.5rem*var(--nav-scale))] shrink-0 items-center justify-center rounded-lg border-0 bg-transparent text-[var(--text)] transition-colors hover:bg-[var(--stroke)] active:opacity-70"
          >
            <X size={navRuntimeScaledPx(22)} strokeWidth={2} />
          </button>
        </div>

        <div className="flex flex-1 flex-col px-[calc(1rem*var(--nav-scale))] py-[calc(1rem*var(--nav-scale))]">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                pageMode={navData.pageMode}
                onClick={closeMobileMenu}
                className="flex min-h-[calc(44px*var(--nav-scale))] items-center rounded-lg px-[calc(1rem*var(--nav-scale))] py-[calc(0.75rem*var(--nav-scale))] text-[calc(15px*var(--nav-scale))] font-medium text-[var(--text)] no-underline transition-colors hover:bg-[var(--stroke)]/50 active:bg-[var(--stroke)] [font-family:var(--font-family)] min-w-max shrink-0"
                activeClassName="text-[var(--accent)]"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {navData.phoneNumber && (
            <a
              href={`tel:${navData.phoneNumber.replace(/\s/g, "")}`}
              onClick={closeMobileMenu}
              className="mt-2 flex min-h-[calc(44px*var(--nav-scale))] min-w-max shrink-0 items-center gap-2 rounded-lg px-[calc(1rem*var(--nav-scale))] py-[calc(0.75rem*var(--nav-scale))] font-[family-name:var(--font-family)] text-[calc(15px*var(--nav-scale))] font-medium text-[var(--accent)] no-underline transition-colors hover:bg-[var(--stroke)]/50"
            >
              <Phone size={navRuntimeScaledPx(18)} strokeWidth={2} />
              {navData.phoneNumber}
            </a>
          )}

          {siteData.showThemeSwitch && (
            <div className="mt-[calc(1rem*var(--nav-scale))] border-t border-[var(--stroke)] pt-[calc(1rem*var(--nav-scale))]">
              <ThemeToggle />
            </div>
          )}

          <div className="mt-[calc(1.5rem*var(--nav-scale))]">
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              style={{
                borderRadius: "0.5rem",
                padding: `${navRuntimeScaledPx(14)}px ${navRuntimeScaledPx(24)}px`,
                minHeight: navRuntimeScaledPx(48),
              }}
              onClick={() => {
                closeMobileMenu();
                handleCTAClick();
              }}
            >
              {navData.cta1}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}