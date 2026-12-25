/* Server shell: exports this route's metadata; CaseStudiesPage is the client UI. */

import { pageMetadata } from "@/lib/seo";
import CaseStudiesPage from "./CaseStudiesPage";

export const metadata = pageMetadata({
  title: "Case Studies: Real Estate Tech & Immersive Projects | Luminexa",
  description:
    "How Luminexa solves real problems with interactive mapping, 3D immersive experiences, 360° virtual tours and custom software: the brief, the build, the result.",
  path: "/case-studies",
});

export default function Page() {
  return <CaseStudiesPage />;
}
