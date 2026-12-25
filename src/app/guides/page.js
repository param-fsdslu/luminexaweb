/* Server shell: exports this route's metadata; GuidesPage is the client UI. */
/* noindex: an unlinked template page. */

import { pageMetadata } from "@/lib/seo";
import GuidesPage from "./GuidesPage";

export const metadata = pageMetadata({
  title: "Guides | Luminexa",
  description: "Luminexa product guides.",
  path: "/guides",
  noindex: true,
});

export default function Page() {
  return <GuidesPage />;
}
