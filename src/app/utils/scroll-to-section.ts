/**
 * Single source of truth for in-page scroll with fixed-nav offset (matches nav CTA / handleCtaAction).
 */

export const SECTION_SCROLL_OFFSET_PX = 100;

/**
 * Scroll to an element by id (with or without leading `#`). Updates location hash when successful.
 */
export function scrollToSectionById(sectionId: string): void {
  const id =
    typeof sectionId === "string" && sectionId.startsWith("#")
      ? sectionId.slice(1)
      : sectionId;
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  const top =
    el.getBoundingClientRect().top + window.scrollY - SECTION_SCROLL_OFFSET_PX;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  if (window.history?.pushState) {
    window.history.pushState(null, "", `#${id}`);
  }
}
