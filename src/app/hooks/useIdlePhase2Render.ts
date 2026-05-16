import { useEffect, useState } from "react";
/**
 * After first paint, flips true on idle (or timeout) so below-hero sections can mount
 * without contending with LCP on the critical path.
 */
export function useIdlePhase2Render(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const run = () => {
      if (!cancelled) setReady(true);
    };
    if (typeof requestIdleCallback !== "undefined") {
      const id = requestIdleCallback(run, { timeout: 2000 });
      return () => {
        cancelled = true;
        cancelIdleCallback(id);
      };
    }
    const t = window.setTimeout(run, 1);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, []);
  return ready;
}
