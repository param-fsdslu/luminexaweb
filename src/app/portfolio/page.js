/* The portfolio is empty for now, as asked. To show the projects again, render
   <Projects /> (./Projects.js) in place of <ComingSoon />. */

import { pageMetadata } from "@/lib/seo";
import ComingSoon from "./ComingSoon";

export const metadata = pageMetadata({
  title: "Portfolio: Coming Soon | Luminexa",
  description:
    "The Luminexa portfolio is coming soon: interactive plot maps, 360° virtual tours, aerial visualization and web platforms.",
  path: "/portfolio",
});

export default function Page() {
  return <ComingSoon />;
}
