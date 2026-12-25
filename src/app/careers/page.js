/* Server shell: exports this route's metadata; CareersPage is the client UI. */

import { pageMetadata } from "@/lib/seo";
import CareersPage from "./CareersPage";

export const metadata = pageMetadata({
  title: "Careers at Luminexa Technologies, Bangalore",
  description:
    "Join Luminexa in Bangalore to build 360° virtual tours, interactive mapping, 3D and WebXR experiences and AI-powered software. See open roles and how to apply.",
  path: "/careers",
});

export default function Page() {
  return <CareersPage />;
}
