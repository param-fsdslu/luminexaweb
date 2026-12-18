/**
 * Shared India SEO for the service pages.
 *
 * - CITIES feeds the Service JSON-LD `areaServed` (src/lib/serviceMetadata.js) and
 *   the city list on the 3D Immersive page.
 * - indiaSeo() builds a service's whole `seo` object: title, description, meta
 *   keywords with Bangalore and major-metro variants, and the Service schema fields.
 * - localKeywords() is the lighter version for sub-service pages: core terms plus
 *   Bangalore and India phrases, without the per-metro spread.
 *
 * Google ignores the keywords meta tag; titles, descriptions, on-page copy and the
 * structured data carry the ranking weight. The keywords are kept for Bing and
 * other engines that still read them, and are capped so they never read as stuffing.
 */

/* Main Indian markets, home market first. `alternateName` is the older or colloquial
   spelling people still search with (Bangalore, Gurgaon …). */
export const CITIES = [
  { name: "Bengaluru", alternateName: "Bangalore" },
  { name: "Mumbai", alternateName: "Bombay" },
  { name: "Navi Mumbai" },
  { name: "Thane" },
  { name: "Pune" },
  { name: "Hyderabad" },
  { name: "Chennai", alternateName: "Madras" },
  { name: "Delhi", alternateName: "New Delhi" },
  { name: "Gurugram", alternateName: "Gurgaon" },
  { name: "Noida" },
  { name: "Kolkata", alternateName: "Calcutta" },
  { name: "Ahmedabad" },
  { name: "Kochi", alternateName: "Cochin" },
  { name: "Coimbatore" },
  { name: "Mysuru", alternateName: "Mysore" },
  { name: "Mangaluru", alternateName: "Mangalore" },
  { name: "Thiruvananthapuram", alternateName: "Trivandrum" },
  { name: "Visakhapatnam", alternateName: "Vizag" },
  { name: "Jaipur" },
  { name: "Chandigarh" },
  { name: "Lucknow" },
  { name: "Indore" },
  { name: "Nagpur" },
  { name: "Surat" },
  { name: "Vadodara" },
  { name: "Bhubaneswar" },
  { name: "Goa" },
];

/* Metros that get their own keyword variants, in the spelling people search with. */
export const METROS = [
  "Mumbai",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Delhi NCR",
  "Gurgaon",
  "Noida",
  "Kolkata",
  "Ahmedabad",
  "Kochi",
];

const unique = (list) => [...new Set(list.filter(Boolean))];

/* "CRM development company in Bangalore", but "plot mapping company in Bangalore":
   phrases that already name the provider just take the place. */
const inPlace = (phrase, place) =>
  /\b(company|services|development|agency)$/i.test(phrase)
    ? `${phrase} in ${place}`
    : `${phrase} company in ${place}`;

/**
 * Core terms, then Bangalore phrases (both spellings), then two variants per metro,
 * then India-wide phrases. `primary` / `secondary` are the phrases cities attach to.
 */
export function indiaKeywords({ core = [], primary, secondary = primary, bangalore = [] }) {
  return unique([
    ...core,
    `${primary} Bangalore`,
    inPlace(primary, "Bangalore"),
    `${secondary} Bengaluru`,
    ...bangalore,
    ...METROS.flatMap((city) => [`${primary} ${city}`, `${secondary} ${city}`]),
    `${primary} India`,
    inPlace(primary, "India"),
  ]);
}

/* Sub-service pages: core terms plus Bangalore and India phrases only. */
export function localKeywords(core, primary) {
  return unique([
    ...core,
    `${primary} Bangalore`,
    inPlace(primary, "Bangalore"),
    `${primary} India`,
  ]);
}

/** A service's full `seo` object. */
export function indiaSeo({ title, description, serviceName, serviceTypes, ...keywordParts }) {
  return {
    title,
    description,
    keywords: indiaKeywords(keywordParts),
    serviceName,
    serviceTypes,
    areaServed: CITIES,
  };
}
