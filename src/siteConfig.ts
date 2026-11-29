/**
 * Single source of truth for everything about the practice.
 * UI, meta tags, JSON-LD, sitemap and the footer are all generated from here.
 *
 * Details were taken from the practice's public CQC and NHS listings and from
 * the practice's own website copy.
 * Anything marked TODO needs confirming with the practice before launch.
 */

/**
 * Public site URL (no trailing slash).
 * TODO: confirm the live domain, or set VITE_SITE_ORIGIN in Netlify.
 */
export const SITE_ORIGIN = (
  import.meta.env?.VITE_SITE_ORIGIN ?? "https://www.hicklanedental.co.uk"
).replace(/\/$/, "");

export const BUSINESS_NAME = "Hick Lane Dental Surgery";
export const BUSINESS_LEGAL_NAME = "Hick Lane Dental Surgery Ltd";

export const PHONE_DISPLAY = "01924 474929";
export const PHONE_E164 = "+441924474929";
export const PHONE_HREF = "tel:+441924474929";

export const ADDRESS = {
  street: "17 Hick Lane",
  locality: "Batley",
  region: "West Yorkshire",
  postcode: "WF17 5TD",
  country: "GB",
} as const;

export const ADDRESS_ONE_LINE = `${ADDRESS.street}, ${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postcode}`;

export const GEO = { latitude: 53.711941, longitude: -1.627789 } as const;

export const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(`${BUSINESS_NAME}, ${ADDRESS_ONE_LINE}`);

export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(`${BUSINESS_NAME}, ${ADDRESS_ONE_LINE}`) +
  "&output=embed";

export const CQC_URL = "https://www.cqc.org.uk/location/1-211552806";
export const NHS_LISTING_URL =
  "https://www.nhs.uk/services/dentist/hick-lane-dental-surgery/V002566";
export const NHS_111_URL = "https://111.nhs.uk/";

/** From the practice's own copy. */
export const ESTABLISHED_YEAR = 2008;
export const LED_SINCE_YEAR = 2015;
export const DENTISTS = ["Dr Omar Munir", "Dr Nazia Ahmed"] as const;

/**
 * Towns patients travel from, used in copy and schema. The first five come from
 * the practice's own copy; the rest are neighbouring towns.
 */
export const AREAS_SERVED = [
  "Batley",
  "Dewsbury",
  "Wakefield",
  "Morley",
  "Leeds",
  "Birstall",
  "Heckmondwike",
  "Cleckheaton",
  "Mirfield",
  "Gomersal",
] as const;

/** Hours are Mon–Fri only. Times are 24h, UK local time. */
export type DayHours = {
  day: string;
  short: string;
  /** null = closed */
  open: string | null;
  close: string | null;
};

export const HOURS: readonly DayHours[] = [
  { day: "Monday", short: "Mon", open: "09:00", close: "17:30" },
  { day: "Tuesday", short: "Tue", open: "09:00", close: "18:30" },
  { day: "Wednesday", short: "Wed", open: "09:00", close: "17:30" },
  { day: "Thursday", short: "Thu", open: "09:00", close: "17:30" },
  { day: "Friday", short: "Fri", open: "09:00", close: "12:30" },
  { day: "Saturday", short: "Sat", open: null, close: null },
  { day: "Sunday", short: "Sun", open: null, close: null },
];

/** "17:30" → "5:30pm", "09:00" → "9am" */
export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12}${suffix}` : `${hour12}:${String(m).padStart(2, "0")}${suffix}`;
}

export const NAV_LINKS = [
  { href: "/#treatments", label: "Treatments" },
  { href: "/#practice", label: "The practice" },
  { href: "/#visit", label: "Visit us" },
  { href: "/#faq", label: "FAQs" },
] as const;

export const NETLIFY_FORM_NAME = "appointment-request";
