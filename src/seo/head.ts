import { HERO_SIZES, heroSrcSet } from "../lib/hero";
import { ADDRESS, BUSINESS_NAME, GEO, SITE_ORIGIN } from "../siteConfig";
import { ROUTES, type Route } from "../routes";
import { getMeta } from "./meta";
import { getSchema } from "./schema";

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Everything that goes inside <head> for a given page. */
export function buildHead(route: Route): string {
  const meta = getMeta(route);
  const url = `${SITE_ORIGIN}${route.path}`;
  const image = `${SITE_ORIGIN}${meta.image}`;
  const robots = meta.noindex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta name="author" content="${esc(BUSINESS_NAME)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="geo.region" content="GB-WYK" />`,
    `<meta name="geo.placename" content="${ADDRESS.locality}, ${ADDRESS.region}" />`,
    `<meta name="geo.position" content="${GEO.latitude};${GEO.longitude}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:site_name" content="${esc(BUSINESS_NAME)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(BUSINESS_NAME)}, a friendly dental practice in Batley" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];

  if (route.kind === "home") {
    // Hero photo is the LCP element; ask the browser for it before CSS finishes.
    tags.push(
      `<link rel="preload" as="image" type="image/avif" imagesrcset="${heroSrcSet("avif")}" imagesizes="${HERO_SIZES}" fetchpriority="high" />`,
    );
  }

  if (!meta.noindex) {
    const json = JSON.stringify(getSchema(route)).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }

  return tags.join("\n    ");
}

/** XML sitemap with the indexable pages. */
export function buildSitemap(today: string): string {
  const priority = (r: Route) =>
    r.kind === "home" ? "1.0" : r.kind === "treatment" ? "0.8" : "0.3";
  const urls = ROUTES.filter((r) => r.kind !== "notFound")
    .map(
      (r) => `  <url>
    <loc>${SITE_ORIGIN}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority(r)}</priority>
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function buildRobots(): string {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}
