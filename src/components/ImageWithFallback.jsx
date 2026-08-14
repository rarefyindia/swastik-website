import React, { useState } from 'react';

/**
 * Renders <img src={src} /> and automatically falls back to `fallback`
 * (usually an icon placeholder) if the image is missing or fails to load.
 * This means you can add real photos to /public/images/... at any time
 * and they'll just start showing up — no code changes needed.
 */
export default function ImageWithFallback({ src, alt, className, fallback }) {
  const [error, setError] = useState(false);

  if (error || !src) return fallback;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}
