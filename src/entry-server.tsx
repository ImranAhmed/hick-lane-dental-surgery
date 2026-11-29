import { renderToString } from "react-dom/server";
import App from "./App";
import { ROUTES, matchRoute } from "./routes";
import { buildHead, buildRobots, buildSitemap } from "./seo/head";

/** Server entry used by scripts/prerender.mjs at build time. */
export function render(path: string) {
  const route = matchRoute(path);
  return {
    html: renderToString(<App route={route} />),
    head: buildHead(route),
  };
}

export { ROUTES, buildRobots, buildSitemap };
