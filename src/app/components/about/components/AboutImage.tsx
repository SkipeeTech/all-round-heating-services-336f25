import React from "react";

interface AboutImageProps {
  src: string;
  alt: string;
  height?: string | number;
  width?: string | number;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  borderRadius?: string;
  overlay?: string;
  className?: string;
}

const objectFitClass: Record<string, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
  none: "object-none",
  "scale-down": "object-scale-down",
};

export function AboutImage({
  src,
  alt,
  objectFit = "cover",
  overlay,
  className = "",
}: AboutImageProps) {
  const fitClass = objectFitClass[objectFit] ?? "object-cover";

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`w-full h-full block ${fitClass}`}
        loading="eager"
        decoding="async"
      />

      {overlay && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: overlay }}
          aria-hidden
        />
      )}
    </div>
  );
}