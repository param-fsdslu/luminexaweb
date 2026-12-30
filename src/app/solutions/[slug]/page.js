/**
 * /solutions/[slug]: one page per search phrase, listed in src/data/solutions.js.
 * A server component, for the metadata and JSON-LD; the same split as /services.
 *
 * Two of them are service pages that moved here from /services, with their own
 * page component; the rest are drawn by SolutionPage.
 */

import { notFound } from "next/navigation";
import services from "@/data/serviceData";
import solutions from "@/data/solutions";
import { jsonLd } from "@/lib/seo";
import { buildServiceMetadata, buildServiceSchemas } from "@/lib/serviceMetadata";
import ImageMappingPage from "@/components/services/ImageMappingPage";
import SolutionPage from "@/components/services/SolutionPage";
import VirtualTourPage from "@/components/services/VirtualTourPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

/* what the metadata and schemas are made from, for either kind */
function resolve(slug) {
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) return null;
  const urlPath = `/solutions/${slug}`;
  const service = services.find((s) => s.slug === solution.service);
  if (!service) {
    const record = { ...solution, faqs: solution.content.faqs.items };
    return { solution, seo: { record, urlPath, images: [solution.image] } };
  }
  const subService = service.subServices?.find((s) => s.subSlug === solution.subService);
  return {
    solution,
    service,
    subService,
    seo: subService
      ? { record: subService, parent: service, urlPath, images: [subService.heroImage, subService.image, service.image] }
      : { record: service, urlPath, images: [service.image] },
  };
}

export async function generateMetadata({ params }) {
  const found = resolve((await params).slug);
  return found ? buildServiceMetadata(found.seo) : {};
}

export default async function Page({ params }) {
  const found = resolve((await params).slug);
  if (!found) notFound();
  const { solution, service, subService, seo } = found;

  let page = <SolutionPage slug={solution.slug} />;
  if (subService) page = <ImageMappingPage service={{ slug: service.slug, title: service.title }} subService={subService} />;
  else if (service) page = <VirtualTourPage service={{ slug: service.slug, title: service.title }} />;

  return (
    <>
      {buildServiceSchemas(seo).map((schema) => (
        <script key={schema["@type"]} {...jsonLd(schema)} />
      ))}
      {page}
    </>
  );
}
