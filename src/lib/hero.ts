import { IMAGE_MANIFEST } from "../data/imageManifest";

/** `sizes` for the home hero photo. Shared with the <link rel="preload"> hint. */
export const HERO_SIZES = "(min-width: 1024px) 520px, 94vw";

export function heroSrcSet(format: "avif" | "webp" | "jpg") {
  return IMAGE_MANIFEST.checkup.widths
    .map((w) => `/img/checkup-${w}.${format} ${w}w`)
    .join(", ");
}
