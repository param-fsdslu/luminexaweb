/* Server shell: exports this route's metadata; TestimonialsPage is the client UI. */
/* noindex: the page still shows placeholder testimonials and is not linked from the site.
   Replace them with real, attributable quotes before indexing it. */

import { pageMetadata } from "@/lib/seo";
import TestimonialsPage from "./TestimonialsPage";

export const metadata = pageMetadata({
  title: "Testimonials | Luminexa",
  description: "What clients say about working with Luminexa Technologies.",
  path: "/testimonials",
  noindex: true,
});

export default function Page() {
  return <TestimonialsPage />;
}
