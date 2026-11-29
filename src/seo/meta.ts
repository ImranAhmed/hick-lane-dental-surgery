import { getTreatment } from "../data/treatments";
import { BUSINESS_NAME, ESTABLISHED_YEAR, PHONE_DISPLAY, ADDRESS } from "../siteConfig";
import type { Route } from "../routes";

export type PageMeta = {
  title: string;
  description: string;
  /** Social share image path (root-relative). */
  image: string;
  noindex?: boolean;
};

export const HOME_META: PageMeta = {
  title: `Dentist in Batley | ${BUSINESS_NAME} · ${ADDRESS.postcode}`,
  description: `Family-run private and NHS dentist at 17 Hick Lane, Batley, serving local families since ${ESTABLISHED_YEAR}. Check-ups, hygiene, whitening, emergency care. Call ${PHONE_DISPLAY}.`,
  image: "/og-image.jpg",
};

export function getMeta(route: Route): PageMeta {
  switch (route.kind) {
    case "home":
      return HOME_META;
    case "treatment": {
      const t = getTreatment(route.slug);
      return t
        ? {
            title: t.seoTitle,
            description: t.seoDescription,
            image: "/og-image.jpg",
          }
        : HOME_META;
    }
    case "privacy":
      return {
        title: `Privacy notice | ${BUSINESS_NAME}`,
        description: `How ${BUSINESS_NAME} collects, uses and protects your personal information when you use this website.`,
        image: "/og-image.jpg",
      };
    case "notFound":
      return {
        title: `Page not found | ${BUSINESS_NAME}`,
        description: "We could not find the page you were looking for.",
        image: "/og-image.jpg",
        noindex: true,
      };
  }
}
