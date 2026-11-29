import type { CSSProperties } from "react";
import { IMAGE_MANIFEST, type ImageKey } from "../data/imageManifest";

type Props = {
  name: ImageKey;
  alt: string;
  /** Honest `sizes` attribute so the browser picks the smallest adequate file. */
  sizes: string;
  /** Above-the-fold image: eager load + high fetch priority. */
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
};

const srcSet = (name: ImageKey, format: "avif" | "webp" | "jpg") =>
  IMAGE_MANIFEST[name].widths.map((w) => `/img/${name}-${w}.${format} ${w}w`).join(", ");

export function Picture({ name, alt, sizes, priority = false, className, style }: Props) {
  const meta = IMAGE_MANIFEST[name];
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, "webp")} sizes={sizes} />
      <img
        src={`/img/${name}-960.jpg`}
        srcSet={srcSet(name, "jpg")}
        sizes={sizes}
        width={meta.width}
        height={meta.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        // React 18 only forwards the lowercase spelling of this attribute.
        {...(priority ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
        className={className}
        style={style}
      />
    </picture>
  );
}
