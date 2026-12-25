/**
 * Blog post route — a server component, so the post can export real metadata.
 *
 * The previous version was `"use client"`, which meant Next could not emit a
 * <title>, description, canonical or Open Graph tags for any post. The interactive
 * parts now live in BlogArticle; this file only resolves the post, builds metadata
 * and emits BlogPosting, BreadcrumbList and FAQPage JSON-LD.
 *
 * Per-post SEO overrides come from the `seo` key in src/data/blogData.js.
 */

import { notFound } from "next/navigation";
import blogs from "@/data/blogData";
import BlogArticle from "./BlogArticle";
import { pageMetadata, jsonLd, breadcrumbSchema, SITE, ORGANIZATION_ID } from "@/lib/seo";

const findPost = (slug) => blogs.find((b) => b.slug === slug);

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = findPost(slug);

  if (!post) {
    return { title: "Post not found | Luminexa", robots: { index: false } };
  }

  return pageMetadata({
    title: post.seo?.title || `${post.title} | Luminexa`,
    description: post.seo?.description || post.shortDescription,
    path: `/blogs/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt || post.title,
    type: "article",
    openGraph: {
      publishedTime: post.date,
      authors: post.author ? [post.author] : undefined,
    },
  });
}

const BlogPostPage = async ({ params }) => {
  const { slug } = await params;
  const post = findPost(slug);

  if (!post) notFound();

  const url = `${SITE}/blogs/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seo?.description || post.shortDescription,
    image: post.image ? [`${SITE}${post.image}`] : undefined,
    author: { "@type": "Organization", name: post.author || "Luminexa Technologies" },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Luminexa Technologies",
      logo: { "@type": "ImageObject", url: `${SITE}/logo3-icon.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": `${SITE}/blogs#blog` },
    inLanguage: "en-IN",
    datePublished: post.date,
  };

  const breadcrumbs = breadcrumbSchema([
    { name: "Blogs", path: "/blogs" },
    { name: post.title, path: `/blogs/${post.slug}` },
  ]);

  /* Only emit FAQ schema for posts that actually render an FAQ block. */
  const faqSchema = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <>
      <script {...jsonLd(articleSchema)} />
      <script {...jsonLd(breadcrumbs)} />
      {faqSchema ? <script {...jsonLd(faqSchema)} /> : null}

      <BlogArticle
        post={post}
        related={blogs.filter((b) => b.slug !== post.slug).slice(0, 2)}
      />
    </>
  );
};

export default BlogPostPage;
