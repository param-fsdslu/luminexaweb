/* Server shell: exports this route's metadata; GetStartedPage is the client UI. */

import { pageMetadata } from "@/lib/seo";
import GetStartedPage from "./GetStartedPage";

export const metadata = pageMetadata({
  title: "Get Started: Request a Project Proposal | Luminexa",
  description:
    "Tell us about your project, from 360° virtual tours and interactive mapping to 3D immersive, AI or custom software, and get a tailored proposal from Luminexa.",
  path: "/getstarted",
});

export default function Page() {
  return <GetStartedPage />;
}
