/**
 * Metadata and JSON-LD for /services/[slug] and /services/[slug]/[subSlug].
 *
 * Titles and descriptions come from each record's `seo` key (src/data/serviceData.js
 * and the sub-service files it imports), falling back to the record's own title and
 * description so a new service never ships the homepage's title again.
 *
 * Optional `seo` extras: `keywords` (meta keywords), and for the Service schema
 * `serviceName`, `serviceTypes` and `areaServed` ([{ name, alternateName? }] cities
 * in India). Services build these with indiaSeo() in src/data/seoIndia.js; sub-services
 * add keywords with localKeywords() and inherit their parent's areaServed. A
 * record-level `faqs` array is emitted as FAQPage schema — only set it where the
 * page actually renders those FAQs.
 */

const SITE = "https://luminexa.in";

/* The first image path given. Don't check these on disk: an fs call on a path
   under process.cwd() makes Next copy the whole of /public into the server
   function, which outgrew Netlify's upload limit. Every routed record points
   at a real image; the dummy paths left in virtualtour.js are no longer routed. */
const firstImage = (candidates) =>
  candidates.find((src) => typeof src === "string" && src.startsWith("/"));

export function buildServiceMetadata({ record, urlPath, images }) {
  const name = String(record.title || "").trim();
  const title = record.seo?.title || `${name} | Luminexa`;
  const description = record.seo?.description || String(record.description || "").trim();
  const url = `${SITE}${urlPath}`;
  const image = firstImage(images);

  return {
    title,
    description,
    keywords: record.seo?.keywords?.length ? record.seo.keywords : undefined,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "Luminexa Technologies",
      images: image ? [{ url: `${SITE}${image}`, alt: name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [`${SITE}${image}`] : undefined,
    },
  };
}

/* The business behind every service; mirrors the address on /contact-us. */
const PROVIDER = {
  "@type": "Organization",
  name: "Luminexa Technologies",
  url: SITE,
  logo: `${SITE}/logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1st Stage Banashankari",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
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

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Services", item: `${SITE}/services` },
      parent && {
        name: String(parent.title || "").trim(),
        item: `${SITE}/services/${parent.slug}`,
      },
      { name, item: url },
    ]
      .filter(Boolean)
      .map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  };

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
