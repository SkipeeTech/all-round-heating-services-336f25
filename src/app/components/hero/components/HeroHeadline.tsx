import React from "react";

interface HeroHeadlineProps {
  headline: string;
  spacing?: string;
  multiplier?: number;
  className?: string;
}

export function HeroHeadline({
  headline,
  spacing,
  multiplier = 1,
  className = "",
}: HeroHeadlineProps) {
  const isLarge = multiplier >= 1.1;
  const sizeClass = isLarge
    ? "typo-role-h1"
    : "typo-role-h1";


  return (
    <h1
      className={`block w-full whitespace-pre-line ${sizeClass} leading-tight tracking-tight text-[var(--text)] font-[family-name:var(--font-family)] ${spacing ? "mb-2" : ""} ${className}`}
      style={{ fontWeight: "var(--font-weight)" }}
    >
      {headline}
    </h1>
  );
}
