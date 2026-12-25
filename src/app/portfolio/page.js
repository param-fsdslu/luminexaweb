/* Server shell: exports this route's metadata; PortfolioPage is the client UI. */
/* noindex: a coming-soon page with no content of its own yet. Drop `noindex` (and add it to
   src/app/sitemap.js) when the real portfolio launches. */

import { pageMetadata } from "@/lib/seo";
import PortfolioPage from "./PortfolioPage";

export const metadata = pageMetadata({
  title: "Portfolio (Coming Soon) | Luminexa",
  description:
    "Luminexa's project portfolio is on its way. In the meantime, read our case studies or get in touch about your project.",
  path: "/portfolio",
  noindex: true,
});

export default function Page() {
  return <PortfolioPage />;
}
