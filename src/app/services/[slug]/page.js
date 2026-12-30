/**
 * Service route — a server component, so each service can export real metadata.
 *
 * The previous version was `"use client"`, so every service page shipped the
 * homepage's <title> and description. Same split as /blogs/[slug]: this file
 * resolves the service and builds metadata; ServiceDetails renders the page.
 *
 * Per-service SEO comes from the `seo` key in src/data/serviceData.js.
 */

import { notFound } from "next/navigation";
import services from "@/data/serviceData";
import { buildServiceMetadata, buildServiceSchemas } from "@/lib/serviceMetadata";
import { hasMoved } from "@/data/servicePaths";
import ServiceDetails from "./ServiceDetails";

const findService = (slug) => services.find((s) => s.slug === slug);

export function generateStaticParams() {
  return services.filter((s) => !hasMoved(s.slug)).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = findService(slug);

  if (!service) {
    return { title: "Service not found | Luminexa" };
  }

  return buildServiceMetadata({
    record: service,
    urlPath: `/services/${service.slug}`,
    images: [service.image],
  });
}

const ServicePage = async ({ params }) => {
  const { slug } = await params;
  const service = findService(slug);

  if (!service) notFound();

  const schemas = buildServiceSchemas({
    record: service,
    urlPath: `/services/${service.slug}`,
    images: [service.image],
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
      <ServiceDetails />
    </>
  );
};

export default ServicePage;
