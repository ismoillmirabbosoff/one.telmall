"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Optimized image using next/image (fill mode).
 * - Lazy-loaded + responsive srcset + AVIF/WebP via next/image.
 * - Parent MUST be position:relative with a defined size (e.g. aspect-square).
 * - Shows a soft skeleton shimmer while loading and a 📦 fallback on error.
 */
export default function SmartImage({
  src,
  alt = "",
  sizes = "(max-width: 768px) 50vw, 25vw",
  className = "object-cover",
  priority = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-50 to-accent-50 text-3xl dark:from-white/5 dark:to-white/0">
        📦
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-black/5 to-black/10 dark:from-white/5 dark:to-white/10" />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
