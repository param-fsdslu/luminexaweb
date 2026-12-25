/* Server shell: exports this route's metadata; ApiReferencePage is the client UI. */
/* noindex: an unlinked template page. */

import { pageMetadata } from "@/lib/seo";
import ApiReferencePage from "./ApiReferencePage";

export const metadata = pageMetadata({
  title: "API Reference | Luminexa",
  description: "Luminexa API reference.",
  path: "/api-reference",
  noindex: true,
});

export default function Page() {
  return <ApiReferencePage />;
}
