import { useSyncExternalStore } from "react";

const DEFAULT_THRESHOLD_PX = 24;

function scrollY(): number {
  if (typeof window === "undefined") return 0;
  return window.scrollY || document.documentElement.scrollTop || 0;
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
  const handleResize = () => {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(callback, 100);
  };
  window.addEventListener("scroll", callback, { passive: true });
  window.addEventListener("resize", handleResize, { passive: true });
  return () => {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    window.removeEventListener("scroll", callback);
    window.removeEventListener("resize", handleResize);
  };
}

/**
 * True when the page is scrolled past `thresholdPx`. Drives compact nav styling
 * (height, shadow, backdrop, padding) for all nav variants.
 */
export function useNavScrolled(thresholdPx: number = DEFAULT_THRESHOLD_PX): boolean {
  return useSyncExternalStore(
    subscribe,
    () => scrollY() > thresholdPx,
    () => false
  );
}
