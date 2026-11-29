import { HOME_FAQS } from "../data/faq";
import { TREATMENTS, getTreatment } from "../data/treatments";
import {
  ADDRESS,
  AREAS_SERVED,
  BUSINESS_LEGAL_NAME,
  BUSINESS_NAME,
  CQC_URL,
  DENTISTS,
  ESTABLISHED_YEAR,
  GEO,
  HOURS,
  NHS_LISTING_URL,
  PHONE_E164,
  SITE_ORIGIN,
  MAPS_DIRECTIONS_URL,
} from "../siteConfig";
import { treatmentPath, type Route } from "../routes";
import { getMeta } from "./meta";

const ORG_ID = `${SITE_ORIGIN}/#practice`;
const SITE_ID = `${SITE_ORIGIN}/#website`;

const abs = (path: string) => `${SITE_ORIGIN}${path}`;

const practice = {
  "@type": ["Dentist", "LocalBusiness"],
  "@id": ORG_ID,
  name: BUSINESS_NAME,
  legalName: BUSINESS_LEGAL_NAME,
  url: abs("/"),
  description: `Family-run private and NHS dental practice in Batley, West Yorkshire, established in ${ESTABLISHED_YEAR}. General, restorative, preventative and cosmetic dentistry including check-ups, hygiene, fillings, teeth whitening, crowns and bridges, root canal treatment, dentures and emergency dental care.`,
  foundingDate: String(ESTABLISHED_YEAR),
  employee: DENTISTS.map((name) => ({
    "@type": "Person",
    name,
    honorificPrefix: "Dr",
    worksFor: { "@id": ORG_ID },
  })),
  telephone: PHONE_E164,
  image: [abs("/og-image.jpg"), abs("/img/checkup-1280.jpg")],
  logo: {
    "@type": "ImageObject",
    url: abs("/icon-512.png"),
    width: 512,
    height: 512,
  },
  medicalSpecialty: "Dentistry",
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.locality,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postcode,
    addressCountry: ADDRESS.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: GEO.latitude,
    longitude: GEO.longitude,
  },
  hasMap: MAPS_DIRECTIONS_URL,
  openingHoursSpecification: HOURS.filter((h) => h.open && h.close).map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.day,
    opens: h.open,
    closes: h.close,
  })),
  areaServed: AREAS_SERVED.map((name) => ({ "@type": "City", name })),
  sameAs: [CQC_URL, NHS_LISTING_URL],
  knowsAbout: TREATMENTS.map((t) => t.name),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Dental treatments",
    itemListElement: TREATMENTS.map((t) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: t.name,
        url: abs(treatmentPath(t.slug)),
        provider: { "@id": ORG_ID },
      },
    })),
  },
};

const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: abs("/"),
  name: BUSINESS_NAME,
  inLanguage: "en-GB",
  publisher: { "@id": ORG_ID },
};

const faqSchema = (faqs: readonly { q: string; a: string }[], id: string) => ({
  "@type": "FAQPage",
  "@id": id,
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: abs(item.path),
  })),
});

/** All structured data for a route, as a single @graph. */
export function getSchema(route: Route) {
  const meta = getMeta(route);
  const graph: Record<string, unknown>[] = [practice, website];

  const webPage = (type = "WebPage") => ({
    "@type": type,
    "@id": `${abs(route.path)}#webpage`,
    url: abs(route.path),
    name: meta.title,
    description: meta.description,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-GB",
    primaryImageOfPage: { "@type": "ImageObject", url: abs(meta.image) },
  });

  if (route.kind === "home") {
    graph.push(webPage(), faqSchema(HOME_FAQS, abs("/#faq")));
    graph.push({
      "@type": "ItemList",
      "@id": abs("/#treatments"),
      name: "Dental treatments at Hick Lane Dental Surgery",
      itemListElement: TREATMENTS.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.name,
        url: abs(treatmentPath(t.slug)),
      })),
    });
  }

  if (route.kind === "treatment") {
    const t = getTreatment(route.slug);
    if (t) {
      graph.push(webPage("MedicalWebPage"));
      graph.push({
        "@type": "Service",
        "@id": `${abs(route.path)}#service`,
        name: t.name,
        serviceType: t.name,
        description: t.seoDescription,
        url: abs(route.path),
        provider: { "@id": ORG_ID },
        areaServed: AREAS_SERVED.map((name) => ({ "@type": "City", name })),
      });
      graph.push(
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Treatments", path: "/#treatments" },
          { name: t.name, path: route.path },
        ]),
      );
      graph.push(faqSchema(t.faqs, `${abs(route.path)}#faq`));
    }
  }

  if (route.kind === "privacy") {
    graph.push(webPage());
    graph.push(
      breadcrumb([
        { name: "Home", path: "/" },
        { name: "Privacy notice", path: route.path },
      ]),
    );
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
