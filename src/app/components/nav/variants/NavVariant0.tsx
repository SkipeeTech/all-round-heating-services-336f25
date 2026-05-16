/**
 * VARIANT 0: Traditional — FIXED
 * Updates:
 *  1. Logo pushed fully left on desktop
 *  2. Mobile logo perfectly centered
 *  3. Removed centered/max-width navbar behavior
 *  4. Added negative desktop margin to logo
 *  5. Removed container horizontal padding effect
 */

import React, { useState, useEffect } from "react";
import { useNavScrolled } from "../hooks/useNavScrolled";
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
import {
  NAV_ELEMENT_SCALE,
  NAV_LOGO_COMPACT_SCALE,
  NAV_LOGO_DIMS,
} from "../constants";

export function NavVariant0({ siteData, Button }: NavVariantProps) {
  const navData = useNavData(siteData);
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [transitionsReady, setTransitionsReady] = useState(false);

  const scrolled = useNavScrolled();
  const navScale = scrolled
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

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 w-full
        bg-[var(--bg)]
        border-b-2
        transition-[border-color] duration-300
        motion-reduce:transition-none
        ${
          scrolled
            ? "border-[var(--accent)] shadow-md"
            : "border-[var(--accent)]/40 shadow-none"
        }
      `}
      style={{
        ...navStyleVars,
        ["--nav-scale" as string]: NAV_ELEMENT_SCALE,
        willChange: "border-color",
        transition: transitionsReady ? "border-color 300ms ease-out" : "none",
        paddingTop: scrolled ? "0.15rem" : "1.25rem",
        paddingBottom: scrolled ? "0.15rem" : "1.25rem",
      }}
    >
      <div className="flex h-full min-h-0 w-full items-center justify-between py-[calc(0.5rem*var(--nav-scale))] pl-0 pr-4 sm:pr-6 md:py-[calc(0.75rem*var(--nav-scale))] lg:py-[calc(1rem*var(--nav-scale))] lg:pr-8">
        <div className="relative flex w-full items-center justify-between">

          {/* LEFT SIDE */}
          <div className="z-10 flex items-center">

            {/* Mobile hamburger */}
            <div className="flex w-[44px] items-center justify-start md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                className="flex h-[calc(2.75rem*var(--nav-scale))] w-[calc(2.75rem*var(--nav-scale))] shrink-0 items-center justify-center rounded-md border-0 bg-transparent p-2 text-[var(--text)] opacity-90 transition-colors hover:bg-[var(--stroke)]/40 hover:text-[var(--text)]"
              >
                {mobileMenuOpen ? (
                  <X size={navRuntimeScaledPx(24)} strokeWidth={2} />
                ) : (
                  <Menu size={navRuntimeScaledPx(24)} strokeWidth={2} />
                )}
              </button>
            </div>

            {/* Desktop logo */}
            <div className="hidden md:flex min-w-0 flex-none md:mr-4 md:-ml-6 lg:-ml-8 xl:-ml-10">
              <a
                href={navData.homePath}
                className="block shrink-0 no-underline"
              >
                {navData.logoUrl ? (
                  <NavLogo
                    logoUrl={navData.logoUrl}
                    businessName={navData.businessName}
                    BadgeIcon={navData.iconNames.badge}
                    {...NAV_LOGO_DIMS}
                    containerHeight={navRuntimeScaledPx(60)}
                    imageWidth={navRuntimeScaledPx(220)}
                    wrapperClassName={
                      transitionsReady ? "motion-reduce:transition-none" : ""
                    }
                    showBackground={false}
                  />
                ) : (
                  <span className="text-[calc(1.125rem*var(--nav-scale))] font-bold text-[var(--text)] md:text-[calc(1.5rem*var(--nav-scale))] [font-family:var(--font-family)]">
                    {navData.businessName}
                  </span>
                )}
              </a>
            </div>

            {/* Desktop nav */}
            {hasNavLinks ? (
              <nav
                className="pointer-events-none absolute left-1/2 top-1/2 hidden min-w-0 -translate-x-1/2 -translate-y-1/2 justify-center md:flex"
                aria-label="Primary"
              >
                <div className="pointer-events-auto flex min-w-0 max-w-[min(56vw,640px)] flex-nowrap items-center justify-center gap-x-2 overflow-hidden py-0.5 sm:gap-x-2.5 md:gap-x-3">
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
                          align="center"
                          triggerClassName={`${linkClasses} ${linkBase}`}
                        />
                      );
                    }

                    return (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        pageMode={navData.pageMode}
                        className={`${linkClasses} ${linkBase}`}
                      >
                        {link.label}
                      </NavLink>
                    );
                  })}
                </div>
              </nav>
            ) : null}
          </div>

          {/* MOBILE CENTERED LOGO */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 md:hidden">
            <a
              href={navData.homePath}
              className="pointer-events-auto block shrink-0 no-underline"
            >
              {navData.logoUrl ? (
                <NavLogo
                  logoUrl={navData.logoUrl}
                  businessName={navData.businessName}
                  BadgeIcon={navData.iconNames.badge}
                  {...NAV_LOGO_DIMS}
                  containerHeight={navRuntimeScaledPx(60)}
                  imageWidth={navRuntimeScaledPx(220)}
                  wrapperClassName={
                    transitionsReady ? "motion-reduce:transition-none" : ""
                  }
                  showBackground={false}
                />
              ) : (
                <span className="text-[calc(1.125rem*var(--nav-scale))] font-bold text-[var(--text)] [font-family:var(--font-family)]">
                  {navData.businessName}
                </span>
              )}
            </a>
          </div>

          {/* RIGHT SIDE */}
          <div className="z-10 flex items-center">

            {/* Mobile spacer */}
            <div className="w-[44px] md:hidden" aria-hidden />

            {/* Desktop actions */}
            <div className="hidden md:flex">
              <NavDesktopActionsColumn
                siteData={siteData}
                Button={Button}
                onCtaClick={handleCTAClick}
                ctaLabel={navData.cta1}
                phoneNumber={navData.phoneNumber}
                navScaledPx={navRuntimeScaledPx}
                innerLayout="row"
                ctaButtonClassName="!px-3 !py-2 !text-[12px] !leading-tight shadow-md md:!py-2.5 md:!text-[13px]"
                phoneLinkClassName="flex items-center gap-1.5 px-2 py-1 font-[family-name:var(--font-family)] text-[calc(0.78rem*var(--nav-scale))] font-semibold leading-tight text-[var(--accent)] no-underline transition-opacity hover:opacity-75 md:px-2.5 md:py-1.5"
              />
            </div>
          </div>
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

      {/* Panel */}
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
        <div className="flex flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between border-b border-[var(--stroke)] px-5 py-4">
            <span className="font-[family-name:var(--font-family)] text-sm font-semibold uppercase tracking-wider text-[var(--text)] opacity-70">
              Menu
            </span>

            <button
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="-mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-0 bg-transparent text-[var(--text)] transition-colors hover:bg-[var(--stroke)] active:opacity-70"
            >
              <X size={22} strokeWidth={2} />
            </button>
          </div>

          <div className="flex flex-1 flex-col px-4 py-4">
            <nav className="flex flex-col">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  pageMode={navData.pageMode}
                  onClick={closeMobileMenu}
                  className="flex min-h-[44px] items-center rounded-lg px-4 py-3 text-[15px] font-medium text-[var(--text)] no-underline transition-colors hover:bg-[var(--stroke)]/50 active:bg-[var(--stroke)] [font-family:var(--font-family)] min-w-max shrink-0"
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {navData.phoneNumber && (
              <a
                href={`tel:${navData.phoneNumber.replace(/\s/g, "")}`}
                onClick={closeMobileMenu}
                className="mt-2 flex min-h-[44px] min-w-max shrink-0 items-center gap-2 rounded-lg px-4 py-3 font-[family-name:var(--font-family)] text-[15px] font-medium text-[var(--accent)] no-underline transition-colors hover:bg-[var(--stroke)]/50"
              >
                <Phone size={18} strokeWidth={2} />
                {navData.phoneNumber}
              </a>
            )}

            {siteData.showThemeSwitch && (
              <div className="mt-4 border-t border-[var(--stroke)] pt-4">
                <ThemeToggle />
              </div>
            )}

            <div className="mt-6">
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                style={{
                  borderRadius: "0.5rem",
                  padding: "14px 24px",
                  minHeight: 48,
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
      </div>
    </header>
  );
}