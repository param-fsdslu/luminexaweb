/**
 * Metadata for /services/[slug] and /services/[slug]/[subSlug].
 *
 * Titles and descriptions come from each record's `seo` key (src/data/serviceData.js
 * and the sub-service files it imports), falling back to the record's own title and
 * description so a new service never ships the homepage's title again.
 */

import fs from "node:fs";
import path from "node:path";

const SITE = "https://luminexa.in";

/* Some records still point at placeholder images that aren't in /public; skip those. */
const firstExistingImage = (candidates) =>
  candidates.find(
    (src) =>
      typeof src === "string" &&
      src.startsWith("/") &&
      fs.existsSync(path.join(process.cwd(), "public", src))
  );

export function buildServiceMetadata({ record, urlPath, images }) {
  const name = String(record.title || "").trim();
  const title = record.seo?.title || `${name} | Luminexa`;
  const description = record.seo?.description || String(record.description || "").trim();
  const url = `${SITE}${urlPath}`;
  const image = firstExistingImage(images);

  return {
    title,
    description,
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
