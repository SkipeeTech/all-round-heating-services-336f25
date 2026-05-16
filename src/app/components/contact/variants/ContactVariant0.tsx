/**
 * VARIANT 0: Form Left, Contact Info Right (Variant 1 from sections_variants)
 * Form left (slate-50 background), contact info right with icon boxes
 */

import React from "react";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { useContactData } from "../hooks/useContactData";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { ContactForm } from "../components/ContactForm";
import { getTelUrl } from "../utils/contact-utils";
import type { ContactVariantProps } from "../types";

const MAP_PLACEHOLDER_PATTERN = /YOUR_GOOGLE_MAPS_API_KEY/;

export function ContactVariant0({ siteData, isFirstContentSection }: ContactVariantProps) {
  const {
    contactSectionTitle,
    contactSectionSubtitle,
    phoneNumber,
    whatsappNumber,
    email,
    businessAddress,
    websiteId,
    apiBaseUrl,
    enquiryFormConfig,
    typography,
    spacing,
    styleFamily,
  } = useContactData(siteData);

  // Business hours: same source as location (array or string)
  const rawHours = siteData?.businessHours;
  let businessHoursText: string;
  if (Array.isArray(rawHours) && rawHours.length > 0) {
    businessHoursText = rawHours
      .map((e: { dayLabel?: string; hours?: string }) =>
        e?.dayLabel && e?.hours ? `${e.dayLabel}: ${e.hours}` : ""
      )
      .filter(Boolean)
      .join(", ") || "Mon–Fri: 9am–6pm, Sat–Sun: Closed";
  } else if (typeof rawHours === "string" && rawHours.trim() !== "") {
    businessHoursText = rawHours;
  } else {
    businessHoursText = "Mon–Fri: 9am–6pm, Sat–Sun: Closed";
  }

  const mapEmbedUrl = siteData?.mapEmbedUrl;
  const latitude = siteData?.latitude ?? 37.7749;
  const longitude = siteData?.longitude ?? -122.4194;
  const hasValidMapUrl =
    mapEmbedUrl &&
    typeof mapEmbedUrl === "string" &&
    mapEmbedUrl.trim() !== "" &&
    !MAP_PLACEHOLDER_PATTERN.test(mapEmbedUrl) &&
    (mapEmbedUrl.includes("google.com/maps/embed") ||
      /google\.com\/maps.*output=embed/i.test(mapEmbedUrl) ||
      /maps\.google\.com\/maps/i.test(mapEmbedUrl));

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.contact);
  const infoCardClass =
    "flex items-start gap-3 sm:gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-4 sm:p-5 md:p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]";
  const infoIconBoxClass =
    "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-none bg-[var(--accent)] sm:h-11 sm:w-11 md:h-12 md:w-12";
  const infoTitleClass =
    "font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)] sm:text-lg mb-0.5 sm:mb-1";
  const infoValueClass =
    "font-[family-name:var(--font-family)] text-sm text-[var(--text)] opacity-90 leading-snug sm:text-base break-words";

  return (
    <SectionContainer
      siteData={siteData}
      background="var(--bg)"
      style={styleVars}
      paddingClass={isFirstContentSection ? "pt-8 md:pt-10 pb-6 md:pb-8" : "py-6 md:py-8"}
    >
      <div id="contact">
        <div className="mx-auto mb-8 md:mb-10 max-w-4xl text-center">
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>
            {contactSectionTitle || "Get In Touch"}
          </h2>
          {contactSectionSubtitle && (
            <p className="font-[family-name:var(--font-family)] text-lg text-[var(--accent)]">
              {contactSectionSubtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start lg:gap-x-12">
          <div className="flex min-w-0 flex-col w-full">
            <div
              className="min-w-0 rounded-none border-l-4 border-l-[var(--accent)] p-6 md:p-8 overflow-visible"
              style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
            >
              <ContactForm
                enquiryFormConfig={enquiryFormConfig}
                typography={typography}
                spacing={spacing}
                styleFamily={styleFamily}
                websiteId={websiteId}
                apiBaseUrl={apiBaseUrl}
                submitButtonWrapperClassName="w-full min-w-0 mx-auto lg:max-w-[44%] xl:max-w-[38%]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 w-full">
            {email && (
              <div key="email">
                <div
                  className={`${infoCardClass} cursor-default`}
                  style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
                >
                  <div className={infoIconBoxClass}>
                    <Mail size={22} className="text-white sm:hidden" />
                    <Mail size={24} className="hidden text-white sm:block" />
                  </div>
                  <div className="min-w-0">
                    <h3 className={infoTitleClass}>
                      Email
                    </h3>
                    <p className={infoValueClass}>{email}</p>
                  </div>
                </div>
              </div>
            )}
            {phoneNumber && (
              <a
                key="phone"
                href={getTelUrl(phoneNumber)}
                className={`${infoCardClass} cursor-pointer no-underline text-[var(--text)]`}
                style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
              >
                <div className={infoIconBoxClass}>
                  <Phone size={22} className="text-white sm:hidden" />
                  <Phone size={24} className="hidden text-white sm:block" />
                </div>
                <div className="min-w-0">
                  <h3 className={infoTitleClass}>
                    Phone
                  </h3>
                  <p className={infoValueClass}>{phoneNumber}</p>
                </div>
              </a>
            )}
            {whatsappNumber && (
              <div key="whatsapp">
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${infoCardClass} cursor-pointer no-underline text-[var(--text)]`}
                  style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
                >
                  <div className={infoIconBoxClass}>
                    <MessageCircle size={22} className="text-white sm:hidden" />
                    <MessageCircle size={24} className="hidden text-white sm:block" />
                  </div>
                  <div className="min-w-0">
                    <h3 className={infoTitleClass}>
                      WhatsApp
                    </h3>
                    <p className={infoValueClass}>{whatsappNumber}</p>
                  </div>
                </a>
              </div>
            )}

            {/* Business hours (replaces visit-our-office hours from location section) */}
            <div key="hours">
              <div
                className={`${infoCardClass} cursor-default`}
                style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
              >
                <div className={infoIconBoxClass}>
                  <Clock size={22} className="text-white sm:hidden" />
                  <Clock size={24} className="hidden text-white sm:block" />
                </div>
                <div className="min-w-0">
                  <h3 className={infoTitleClass}>
                    Business hours
                  </h3>
                  <p className={infoValueClass}>{businessHoursText}</p>
                </div>
              </div>
            </div>

            {businessAddress && (
              <div key="address">
                <div
                  className={`${infoCardClass} cursor-default`}
                  style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
                >
                  <div className={infoIconBoxClass}>
                    <MapPin size={22} className="text-white sm:hidden" />
                    <MapPin size={24} className="hidden text-white sm:block" />
                  </div>
                  <div className="min-w-0">
                    <h3 className={infoTitleClass}>
                      Address
                    </h3>
                    <p className={infoValueClass}>{businessAddress}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Map: full-width, spanning from left of form to right edge */}
        <div className="relative h-[320px] w-full overflow-hidden min-h-[200px] mt-8">
          {hasValidMapUrl ? (
            <iframe
              src={mapEmbedUrl}
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              title="Business Location Map"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)]">
              <div className="max-w-sm px-4 text-center">
                <MapPin className="mx-auto mb-2 h-10 w-10 text-[var(--text)] opacity-60" />
                <p className="font-[family-name:var(--font-family)] text-xs text-[var(--text)] opacity-80">
                  Add map embed URL in site data to show map.
                </p>
                <p className="mt-1 font-[family-name:var(--font-family)] text-[10px] text-[var(--text)] opacity-60">
                  {latitude}, {longitude}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </SectionContainer>
  );
}
