import { TREATMENTS } from "./data/treatments";

export type Route =
  | { kind: "home"; path: "/" }
  | { kind: "treatment"; path: string; slug: string }
  | { kind: "privacy"; path: "/privacy/" }
  | { kind: "notFound"; path: "/404/" };

export const HOME: Route = { kind: "home", path: "/" };
export const PRIVACY: Route = { kind: "privacy", path: "/privacy/" };
export const NOT_FOUND: Route = { kind: "notFound", path: "/404/" };

export const treatmentPath = (slug: string) => `/treatments/${slug}/`;

/** Every page that gets prerendered to static HTML. */
export const ROUTES: readonly Route[] = [
  HOME,
  ...TREATMENTS.map(
    (t): Route => ({ kind: "treatment", path: treatmentPath(t.slug), slug: t.slug }),
  ),
  PRIVACY,
  NOT_FOUND,
];

export function matchRoute(pathname: string): Route {
  const clean = pathname.replace(/index\.html$/, "").replace(/\/+$/, "") + "/";
  return ROUTES.find((r) => r.path === clean && r.kind !== "notFound") ?? NOT_FOUND;
}
