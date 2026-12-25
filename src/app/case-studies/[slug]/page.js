/**
 * Case study route — a server component, so each study can export real metadata.
 *
 * Same split as /blogs/[slug]: this file resolves the record, builds metadata and
 * emits JSON-LD; CaseStudyArticle renders the reading experience.
 */

import { notFound } from "next/navigation";
import caseStudies from "@/data/caseStudyData";
import CaseStudyArticle from "./CaseStudyArticle";
import { pageMetadata, jsonLd, breadcrumbSchema, SITE, ORGANIZATION_ID } from "@/lib/seo";

const findStudy = (slug) => caseStudies.find((c) => c.slug === slug);

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = findStudy(slug);

  if (!study) return { title: "Case study not found | Luminexa", robots: { index: false } };

  return pageMetadata({
    title: study.seo?.title || `${study.title} | Luminexa Case Study`,
    description: study.seo?.description || study.shortDescription,
    path: `/case-studies/${study.slug}`,
    image: study.coverImage,
    imageAlt: study.title,
    type: "article",
    openGraph: {
      publishedTime: study.date,
      authors: study.author ? [study.author] : undefined,
    },
  });
}

const CaseStudyPage = async ({ params }) => {
  const { slug } = await params;
  const study = findStudy(slug);

  if (!study) notFound();

  const url = `${SITE}/case-studies/${study.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.seo?.description || study.shortDescription,
    image: study.coverImage ? [`${SITE}${study.coverImage}`] : undefined,
    author: { "@type": "Organization", name: study.author || "Luminexa Technologies" },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Luminexa Technologies",
      logo: { "@type": "ImageObject", url: `${SITE}/logo3-icon.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: study.date,
  };

  return (
    <>
      <script {...jsonLd(schema)} />
      <script
        {...jsonLd(
          breadcrumbSchema([
            { name: "Case Studies", path: "/case-studies" },
            { name: study.title, path: `/case-studies/${study.slug}` },
          ])
        )}
      />
      <CaseStudyArticle
        study={study}
        related={caseStudies.filter((c) => c.slug !== study.slug).slice(0, 2)}
      />
    </>
  );
};

export default CaseStudyPage;
