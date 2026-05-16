import React from "react";
import { cn } from "../../ui/utils";

interface HeroSubheadProps {
  subhead: string;
  spacing?: string;
  className?: string;
}

export function HeroSubhead({
  subhead,
  spacing,
  className = "",
}: HeroSubheadProps) {
  return (
    <p
      className={cn(
        "min-w-0 max-w-full text-base leading-relaxed text-[var(--accent)] opacity-100 font-[family-name:var(--font-family)] break-words sm:text-lg md:text-xl lg:text-2xl",
        spacing && "mb-2",
        className,
      )}
      style={{ fontWeight: "var(--font-weight)" }}
    >
      {subhead}
    </p>
  );
}
