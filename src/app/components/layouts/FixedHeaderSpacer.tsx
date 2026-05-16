import { useEffect, useLayoutEffect } from "react";

/**
 * Document-level CSS var (px) for the fixed `<header>` height. Used by the spacer below Nav.
 * Synced at runtime so tall navs, `--nav-scale`, and breakpoints don't clip the first section.
 */
export const FIXED_HEADER_HEIGHT_VAR = "--sk-fixed-header-height";
const FIXED_HEADER_BG_VAR = "--sk-fixed-header-bg";

/** Prefer site chrome under `#PAGE`; fall back to first `<header>`. */
export function getSiteHeaderElement(): HTMLElement | null {
  const page = document.getElementById("PAGE");
  return (
    (page?.querySelector(":scope > header") as HTMLElement | null) ??
    (document.querySelector("header") as HTMLElement | null)
  );
}

let fixedHeaderSyncSubscribers = 0;
let fixedHeaderSyncCleanup: (() => void) | null = null;

function syncFixedHeaderFromHeader(header: HTMLElement): void {
  const root = document.documentElement;
  const h = Math.ceil(header.getBoundingClientRect().height);
  const headerBg = getComputedStyle(header).backgroundColor;

  if (h > 0) {
    root.style.setProperty(FIXED_HEADER_HEIGHT_VAR, `${h}px`);
    root.style.scrollPaddingTop = `${h}px`;
  }

  if (headerBg) {
    root.style.setProperty(FIXED_HEADER_BG_VAR, headerBg);
  }
}

function attachFixedHeaderSync(header: HTMLElement): () => void {
  const root = document.documentElement;

  const sync = () => {
    syncFixedHeaderFromHeader(header);
  };

  /** Double rAF defers reads past style/layout so we avoid forced synchronous layout on first paint. */
  const scheduleSync = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        sync();
      });
    });
  };

  scheduleSync();

  const handleResize = () => scheduleSync();
  const ro = new ResizeObserver(() => scheduleSync());
  ro.observe(header);
  window.addEventListener("resize", handleResize);

  return () => {
    ro.disconnect();
    window.removeEventListener("resize", handleResize);
    root.style.removeProperty(FIXED_HEADER_HEIGHT_VAR);
    root.style.removeProperty(FIXED_HEADER_BG_VAR);
    root.style.scrollPaddingTop = "";
  };
}

/**
 * Reserve vertical space equal to the fixed site header so content below isn't covered.
 * Measures `#PAGE > header` (falls back to first `header`) and sets {@link FIXED_HEADER_HEIGHT_VAR}
 * on `document.documentElement`, plus `scroll-padding-top` for in-page hash navigation.
 *
 * Uses a subscriber refcount so multiple instances do not clear globals while siblings still mount.
 */
export function FixedHeaderSpacer() {
  useLayoutEffect(() => {
    const header = getSiteHeaderElement();
    if (!header) return;
    syncFixedHeaderFromHeader(header);
  }, []);

  useEffect(() => {
    const header = getSiteHeaderElement();
    if (!header) return;

    fixedHeaderSyncSubscribers += 1;
    if (fixedHeaderSyncSubscribers === 1) {
      fixedHeaderSyncCleanup = attachFixedHeaderSync(header);
    }

    return () => {
      fixedHeaderSyncSubscribers -= 1;
      if (fixedHeaderSyncSubscribers === 0 && fixedHeaderSyncCleanup) {
        fixedHeaderSyncCleanup();
        fixedHeaderSyncCleanup = null;
      }
    };
  }, []);

  return (
    <div
      aria-hidden
      className="shrink-0 w-full"
      style={{
        height: `var(${FIXED_HEADER_HEIGHT_VAR}, 6rem)`,
        minHeight: `var(${FIXED_HEADER_HEIGHT_VAR}, 6rem)`,
        background: `var(${FIXED_HEADER_BG_VAR}, transparent)`,
      }}
    />
  );
}
