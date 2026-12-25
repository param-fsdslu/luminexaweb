/* Server shell: exports the listing's metadata and schema; BlogPage is the client
   UI (the homepage also renders it, with `limit`). */

import blogs from "@/data/blogData";
import { pageMetadata, jsonLd, breadcrumbSchema, SITE, ORGANIZATION_ID } from "@/lib/seo";
import BlogPage from "./BlogPage";

export const metadata = pageMetadata({
  title: "Immersive Technology & Real Estate Tech Blogs | Luminexa",
  description:
    "Guides and insights on 360° virtual tours, interactive plot mapping, 3D immersive real estate, WebAR, AI and PropTech from the Luminexa team in Bangalore.",
  path: "/blogs",
});

const BLOG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE}/blogs#blog`,
  url: `${SITE}/blogs`,
  name: "Luminexa Blog",
  inLanguage: "en-IN",
  publisher: { "@id": ORGANIZATION_ID },
  blogPost: blogs.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${SITE}/blogs/${post.slug}`,
  })),
};

export default function Page() {
  return (
    <>
      <script {...jsonLd(BLOG_SCHEMA)} />
      <script {...jsonLd(breadcrumbSchema([{ name: "Blogs", path: "/blogs" }]))} />
      <BlogPage />
    </>
  );
}
