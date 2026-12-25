/**
 * Career detail — a server shell, so each role has its own metadata and an unknown
 * slug returns a real 404 instead of a 200 "not available" page. CareerDetails is
 * the client UI and still renders the closed state for inactive roles, which are
 * kept out of search results (and out of the sitemap).
 */

import { notFound } from "next/navigation";
import { jobs } from "@/data/careerData";
import { pageMetadata } from "@/lib/seo";
import CareerDetails from "./CareerDetails";

const findJob = (slug) => jobs.find((j) => j.slug === slug);

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = findJob(slug);
  if (!job) return { title: "Role not found | Luminexa", robots: { index: false } };

  return pageMetadata({
    title: `${job.title}${job.active ? "" : " (Closed)"} – Careers at Luminexa`,
    description: job.shortDescription,
    path: `/careers/${job.slug}`,
    noindex: !job.active,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!findJob(slug)) notFound();
  return <CareerDetails />;
}
