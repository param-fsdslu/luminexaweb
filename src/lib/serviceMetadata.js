/**
 * Metadata and JSON-LD for /services/[slug] and /services/[slug]/[subSlug].
 *
 * Titles and descriptions come from each record's `seo` key (src/data/serviceData.js
 * and the sub-service files it imports), falling back to the record's own title and
 * description so a new service never ships the homepage's title again.
 *
 * Optional `seo` extras for the Service schema: `serviceName`, `serviceTypes` and
 * `areaServed` ([{ name, alternateName? }] cities in India). Services build these
 * with indiaSeo() in src/data/seoIndia.js; sub-services inherit their parent's
 * areaServed. `seo.keywords` is not emitted (no meta keywords tag, see
 * src/lib/seo.js); it is kept only as a copywriting note. A record-level `faqs`
 * array is emitted as FAQPage schema — only set it where the page actually
 * renders those FAQs.
 */

import { pageMetadata, breadcrumbSchema, SITE, ORGANIZATION_ID, POSTAL_ADDRESS } from "./seo";

/* The first image path given. Don't check these on disk: an fs call on a path
   under process.cwd() makes Next copy the whole of /public into the server
   function, which outgrew Netlify's upload limit. Every routed record points
   at a real image; the dummy paths left in virtualtour.js are no longer routed. */
const firstImage = (candidates) =>
  candidates.find((src) => typeof src === "string" && src.startsWith("/"));

export function buildServiceMetadata({ record, urlPath, images }) {
  const name = String(record.title || "").trim();

  return pageMetadata({
    title: record.seo?.title || `${name} | Luminexa`,
    description: record.seo?.description || String(record.description || "").trim(),
    path: urlPath,
    image: firstImage(images),
    imageAlt: name,
  });
}

/* The business behind every service: the homepage's Organization, by @id, with
   enough inline for a parser that reads this page alone. */
const PROVIDER = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Luminexa Technologies",
  url: `${SITE}/`,
  address: POSTAL_ADDRESS,
};

/**
 * Service, BreadcrumbList and (when the record has FAQs) FAQPage schema objects.
 * Pass `parent` (the service record) for a sub-service page: it adds the middle
 * breadcrumb and supplies areaServed when the sub-service has none of its own.
 */
export function buildServiceSchemas({ record, urlPath, images, parent }) {
  const name = String(record.title || "").trim();
  const url = `${SITE}${urlPath}`;
  const image = firstImage(images);
  const seo = record.seo || {};
  const cities = seo.areaServed?.length ? seo.areaServed : parent?.seo?.areaServed;

  const areaServed = cities?.length
    ? [
        { "@type": "Country", name: "India" },
        ...cities.map((city) => ({
          "@type": "City",
          name: city.name,
          ...(city.alternateName ? { alternateName: city.alternateName } : {}),
          containedInPlace: { "@type": "Country", name: "India" },
        })),
      ]
    : undefined;

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: seo.serviceName || name,
    serviceType: seo.serviceTypes?.length ? seo.serviceTypes : name,
    description: seo.description || String(record.description || "").trim(),
    url,
    image: image ? `${SITE}${image}` : undefined,
    provider: PROVIDER,
    areaServed,
  };

  const breadcrumbs = breadcrumbSchema(
    [
      { name: "Services", path: "/services" },
      parent && { name: String(parent.title || "").trim(), path: `/services/${parent.slug}` },
      { name, path: urlPath },
    ].filter(Boolean)
  );

  const faq = record.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: record.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return [service, breadcrumbs, faq].filter(Boolean);
}
