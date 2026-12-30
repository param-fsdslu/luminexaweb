/**
 * Sub-service route — a server component, so each sub-service can export real metadata.
 *
 * The previous version was `"use client"`, so every sub-service page shipped the
 * homepage's <title> and description. Same split as /blogs/[slug]: this file
 * resolves the record and builds metadata; SubServiceDetails renders the page.
 *
 * Per-page SEO comes from the `seo` key on each sub-service in src/data/*.js.
 */

import { notFound } from "next/navigation";
import services from "@/data/serviceData";
import { buildServiceMetadata, buildServiceSchemas } from "@/lib/serviceMetadata";
import { hasMoved } from "@/data/servicePaths";
import SubServiceDetails from "./SubServiceDetails";

const findRecords = (slug, subSlug) => {
  const service = services.find((s) => s.slug === slug);
  const subService = (service?.subServices || []).find((ss) => ss.subSlug === subSlug);
  return { service, subService };
};

export function generateStaticParams() {
  return services.flatMap((s) =>
    (s.subServices || [])
      .filter((ss) => !hasMoved(s.slug, ss.subSlug))
      .map((ss) => ({ slug: s.slug, subSlug: ss.subSlug }))
  );
}

export async function generateMetadata({ params }) {
  const { slug, subSlug } = await params;
  const { service, subService } = findRecords(slug, subSlug);

  if (!service || !subService) {
    return { title: "Service not found | Luminexa" };
  }

  return buildServiceMetadata({
    record: subService,
    urlPath: `/services/${service.slug}/${subService.subSlug}`,
    images: [subService.heroImage, subService.image, service.image],
  });
}

const SubServicePage = async ({ params }) => {
  const { slug, subSlug } = await params;
  const { service, subService } = findRecords(slug, subSlug);

  if (!service || !subService) notFound();

  const schemas = buildServiceSchemas({
    record: subService,
    parent: service,
    urlPath: `/services/${service.slug}/${subService.subSlug}`,
    images: [subService.heroImage, subService.image, service.image],
  });

  return (
    <>
      {schemas.map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <SubServiceDetails />
    </>
  );
};

export default SubServicePage;
