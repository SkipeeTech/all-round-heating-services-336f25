import React from "react";

/**
 * Builds CSS custom properties from per-section design tokens.
 * Use on section/footer root so --bg, --text, --accent etc. override globals for that section only.
 * Omit properties that are missing so global tokens apply.
 */
export function getSectionStyleVars(
  tokens: Record<string, unknown> | undefined
): React.CSSProperties {
  const t = tokens || {};
  return {
    "--bg": (t.backgroundColor as string) || undefined,
    "--text": (t.textColor as string) || undefined,
    "--font-family": (t.fontFamily as string) || undefined,
    "--font-weight":
      t.fontWeight != null ? String(t.fontWeight) : undefined,
    "--accent": (t.primaryColor as string) || undefined,
    "--accent2": (t.secondaryColor as string) || undefined,
  } as React.CSSProperties;
}
