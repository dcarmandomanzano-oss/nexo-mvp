import React from "react";
import { assetPath, cn } from "@/lib/utils";

interface AvatarProps {
  src: string;
  alt: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  online?: boolean;
}

export function Avatar({ src, alt, size = "md", className, online }: AvatarProps) {
  const dims = {
    xs: "h-6 w-6",
    sm: "h-8 w-8",
    md: "h-11 w-11",
    lg: "h-14 w-14",
    xl: "h-20 w-20",
  }[size];

  return (
    <div className={cn("relative shrink-0 rounded-full", dims, className)}>
      <img
        src={assetPath(src)}
        alt={alt}
        loading="eager"
        decoding="async"
        className="h-full w-full rounded-full object-cover border border-white/[0.12] bg-[#12151C]"
      />
      {online && (
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-nexo-accent ring-2 ring-nexo-surface" />
      )}
    </div>
  );
}
