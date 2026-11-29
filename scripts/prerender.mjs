/**
 * Static prerender. Runs after `vite build` (client) and `vite build --ssr`.
 *
 * Every route is rendered with React to plain HTML and written to
 * dist/<route>/index.html, so the very first response contains the full page:
 * content, meta tags, canonical URL and JSON-LD. React then hydrates it.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DIST = "dist";
const SSR = path.resolve("dist-ssr/entry-server.js");

const { render, ROUTES, buildSitemap, buildRobots } = await import(
  pathToFileURL(SSR).href
);

let template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
for (const marker of ["<!--app-head-->", "<!--app-html-->"]) {
  if (!template.includes(marker)) {
    throw new Error(`dist/index.html is missing the ${marker} marker`);
  }
}

/**
 * Performance: the stylesheet is small, so inline it (no render-blocking
 * request) and preload the three fonts used above the fold.
 */
const cssLink = template.match(
  /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
);
if (cssLink) {
  const css = fs.readFileSync(path.join(DIST, cssLink[1]), "utf8");
  const assets = fs.readdirSync(path.join(DIST, "assets"));
  const aboveTheFold = [
    /^plus-jakarta-sans-latin-wght-normal-.*\.woff2$/,
    /^fraunces-latin-wght-normal-.*\.woff2$/,
    /^fraunces-latin-wght-italic-.*\.woff2$/,
  ];
  const preloads = aboveTheFold
    .map((re) => assets.find((f) => re.test(f)))
    .filter(Boolean)
    .map(
      (f) =>
        `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}" />`,
    )
    .join("\n    ");
  template = template.replace(
    cssLink[0],
    () => `${preloads}\n    <style>${css}</style>`,
  );
}

for (const route of ROUTES) {
  const { html, head } = render(route.path);
  // Function replacers stop `$` sequences in the markup being interpreted.
  const page = template
    .replace("<!--app-head-->", () => head)
    .replace("<!--app-html-->", () => html);

  let file;
  if (route.kind === "home") file = path.join(DIST, "index.html");
  else if (route.kind === "notFound") file = path.join(DIST, "404.html");
  else file = path.join(DIST, route.path, "index.html");

  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
  console.log(`✔ ${route.path.padEnd(32)} ${(page.length / 1024).toFixed(1)} kB`);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(DIST, "sitemap.xml"), buildSitemap(today));
fs.writeFileSync(path.join(DIST, "robots.txt"), buildRobots());
fs.rmSync("dist-ssr", { recursive: true, force: true });
console.log("✔ sitemap.xml, robots.txt");
