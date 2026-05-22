const FALLBACK_IMAGE = "/img/heroImage/hero-img.png";

/**
 * MockAPI stores image paths as `public/img/...` (legacy static site convention).
 * Next.js serves files from `/public` at `/img/...`.
 */
export const normalizeImageSrc = (src: string | undefined | null): string => {
  if (!src?.trim()) {
    return FALLBACK_IMAGE;
  }

  const trimmed = src.trim();

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  if (trimmed.startsWith("/")) {
    return trimmed;
  }

  if (trimmed.startsWith("public/")) {
    return `/${trimmed.slice("public/".length)}`;
  }

  return `/${trimmed}`;
};
