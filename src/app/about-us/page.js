/* Server shell: exports this route's metadata; AboutPage is the client UI. */

import { pageMetadata } from "@/lib/seo";
import AboutPage from "./AboutPage";

export const metadata = pageMetadata({
  title: "About Luminexa Technologies – Bangalore, India",
  description:
    "Luminexa Technologies is a Bangalore immersive technology company building 360° virtual tours, interactive mapping, 3D experiences and software across India.",
  path: "/about-us",
});

export default function Page() {
  return <AboutPage />;
}
