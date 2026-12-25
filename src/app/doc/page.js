/* Server shell: exports this route's metadata; DocumentationPage is the client UI. */
/* noindex: an unlinked template page. */

import { pageMetadata } from "@/lib/seo";
import DocumentationPage from "./DocumentationPage";

export const metadata = pageMetadata({
  title: "Documentation | Luminexa",
  description: "Luminexa product documentation.",
  path: "/doc",
  noindex: true,
});

export default function Page() {
  return <DocumentationPage />;
}
