/**
 * Shared SEO building blocks: the site constants, a metadata builder every route
 * uses, and the Organization / WebSite schema the rest of the JSON-LD points at.
 *
 * pageMetadata() returns a complete Next `metadata` object (title, description,
 * self-referencing canonical, Open Graph and Twitter card). Use it for every
 * public route: a route that sets only `title` inherits the root layout's
 * Open Graph block, which describes the homepage, so its share card would be wrong.
 *
 * Meta keywords: one site-wide list (keywords.js), which every page inherits from
 * the root layout. Google ignores the tag and Bing treats stuffing it as a spam
 * signal, so it stays out of here. Keyword lists left in the data files are notes
 * for copywriting, not output.
 */

export const SITE = "https://luminexa.in";
export const SITE_NAME = "Luminexa Technologies";
export const LOCALE = "en_IN";

/* Default share image: public/og-image.jpg (1200 × 630). */
export const DEFAULT_OG_IMAGE = {
  url: `${SITE}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Luminexa: 360° virtual tours, interactive mapping and immersive 3D",
};

export const ORGANIZATION_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;

const absolute = (src) => (/^https?:\/\//.test(src) ? src : `${SITE}${src}`);

/**
 * @param {object}  o
 * @param {string}  o.title        complete <title> (the root template passes it through)
 * @param {string}  o.description  meta description
 * @param {string}  o.path         route path, e.g. "/about-us" ("/" for the homepage)
 * @param {string}  [o.image]      share image path or URL; defaults to DEFAULT_OG_IMAGE
 * @param {string}  [o.imageAlt]
 * @param {string}  [o.type]       og:type, "website" or "article"
 * @param {object}  [o.openGraph]  extra/override Open Graph fields (title, description, publishedTime…)
 * @param {object}  [o.twitter]    extra/override Twitter fields (title, description)
 * @param {boolean} [o.noindex]    keep the page out of search results (links are still followed)
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
  openGraph = {},
  twitter = {},
  noindex = false,
}) {
  const url = path === "/" ? `${SITE}/` : `${SITE}${path}`;
  const images = image
    ? [{ url: absolute(image), alt: imageAlt || title }]
    : [DEFAULT_OG_IMAGE];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      locale: LOCALE,
      title,
      description,
      images,
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
      ...twitter,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* The official profiles, as linked from the footer. */
const SAME_AS = [
  "https://www.linkedin.com/company/luminexa-technologies",
  "https://www.instagram.com/_luminexa",
  "https://x.com/_luminexa",
  "https://www.facebook.com/arluminexa/",
  "https://www.youtube.com/@luminexaTechnologies",
];

/* Mirrors the address and contact details on /contact-us and in the footer. */
export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "No. 3895, 80 Feet Rd, 1st Phase Girinagar, VHBCS Layout, BSK",
  addressLocality: "Bengaluru",
  addressRegion: "Karnataka",
  postalCode: "560050",
  addressCountry: "IN",
};

export const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: "Luminexa Technologies Private Limited",
  alternateName: "Luminexa",
  url: `${SITE}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE}/logo3-icon.png`,
    width: 128,
    height: 128,
  },
  image: DEFAULT_OG_IMAGE.url,
  description:
    "Immersive technology and software development company specializing in interactive mapping, 360 virtual tours, 3D immersive solutions and VR web applications.",
  email: "info@luminexa.in",
  telephone: "+91-8660449970",
  address: POSTAL_ADDRESS,
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+91-8660449970",
      email: "support@luminexa.in",
      areaServed: "IN",
      availableLanguage: "en",
    },
  ],
  sameAs: SAME_AS,
  knowsAbout: [
    "360 Virtual Tours",
    "Interactive Plot Mapping",
    "Interactive Real Estate Mapping",
    "3D Immersive Solutions",
    "Virtual Reality",
    "WebXR Development",
    "Augmented Reality",
    "Digital Twins",
    "Real Estate Technology",
    "Artificial Intelligence",
    "Software Development",
  ],
};

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: SITE_NAME,
  alternateName: "Luminexa",
  publisher: { "@id": ORGANIZATION_ID },
  inLanguage: "en-IN",
};

/** BreadcrumbList from [{ name, path }], Home first. */
export function breadcrumbSchema(crumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? `${SITE}/` : absolute(c.path),
    })),
  };
}

/** Props for a JSON-LD <script>: <script {...jsonLd(data)} />. Escapes "<" so a
    string in the data can never close the script tag. */
export function jsonLd(data) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
  };
}
